import re
import json
import spacy
from services.gemini import _rate_limited_generate, MODEL_NAME
from google import genai

# ──────────────────────────────────────────────
#  Load spaCy model
# ──────────────────────────────────────────────
nlp = spacy.load("en_core_web_sm")

# ──────────────────────────────────────────────
#  Section headers commonly expected by ATS
# ──────────────────────────────────────────────
EXPECTED_SECTIONS = ["education", "experience", "skills", "projects"]

# ──────────────────────────────────────────────
#  Action verbs that indicate strong bullets
# ──────────────────────────────────────────────
ACTION_VERBS = {
    "achieved", "administered", "analyzed", "architected", "automated",
    "built", "collaborated", "completed", "conducted", "configured",
    "created", "decreased", "delivered", "deployed", "designed",
    "developed", "directed", "driven", "enabled", "engineered",
    "established", "executed", "expanded", "facilitated", "grew",
    "implemented", "improved", "increased", "initiated", "integrated",
    "introduced", "launched", "led", "managed", "mentored",
    "migrated", "monitored", "negotiated", "operated", "optimized",
    "orchestrated", "organized", "oversaw", "performed", "planned",
    "produced", "proposed", "published", "reduced", "refactored",
    "resolved", "restructured", "scaled", "secured", "simplified",
    "spearheaded", "streamlined", "supervised", "supported", "trained",
    "transformed", "upgraded", "utilized", "wrote",
}


# ──────────────────────────────────────────────
#  Structural ATS scoring (spaCy-powered)
# ──────────────────────────────────────────────
def compute_structural_score(text: str) -> dict:
    """Score the resume structure out of 100 using spaCy NLP."""
    doc = nlp(text)
    details = {}
    score = 0

    # 1. Measurable achievements — 20 pts
    numbers = re.findall(r'\d+[\.\d]*\s*[%$]|\$\s*\d+|#?\d{2,}', text)
    achievement_count = len(numbers)
    pts = min(20, achievement_count * 5)
    score += pts
    details["measurable_achievements"] = {
        "points": pts,
        "max": 20,
        "found": achievement_count,
    }

    # 2. Skills section with >5 keywords — 20 pts
    skills_match = re.search(
        r'(?i)(?:skills|technical\s+skills|core\s+competencies)[:\s]*\n?(.*?)(?:\n\n|\n[A-Z])',
        text,
        re.DOTALL,
    )
    skill_keywords = []
    if skills_match:
        raw = skills_match.group(1).strip()
        # Split on commas, pipes, bullets, newlines
        skill_keywords = [
            s.strip() for s in re.split(r'[,|•·\n]', raw) if s.strip()
        ]
    pts = 20 if len(skill_keywords) > 5 else min(20, len(skill_keywords) * 4)
    score += pts
    details["skills_section"] = {
        "points": pts,
        "max": 20,
        "keywords_found": len(skill_keywords),
    }

    # 3. Proper section headers — 15 pts
    text_lower = text.lower()
    found_sections = [s for s in EXPECTED_SECTIONS if s in text_lower]
    pts = min(15, len(found_sections) * 4)  # 4 pts each, cap at 15
    score += pts
    details["section_headers"] = {
        "points": pts,
        "max": 15,
        "found": found_sections,
    }

    # 4. Action verbs — 15 pts
    lines = text.split("\n")
    action_count = 0
    for line in lines:
        stripped = line.strip().lstrip("•-–—▪◦›» ")
        if stripped:
            first_word = stripped.split()[0].lower().rstrip(",.:;")
            if first_word in ACTION_VERBS:
                action_count += 1
    pts = min(15, action_count * 3)
    score += pts
    details["action_verbs"] = {
        "points": pts,
        "max": 15,
        "count": action_count,
    }

    # 5. Appropriate length (400-800 words) — 10 pts
    word_count = len(text.split())
    if 400 <= word_count <= 800:
        pts = 10
    elif 300 <= word_count < 400 or 800 < word_count <= 1000:
        pts = 7
    elif 200 <= word_count < 300 or 1000 < word_count <= 1200:
        pts = 4
    else:
        pts = 2
    score += pts
    details["length"] = {
        "points": pts,
        "max": 10,
        "word_count": word_count,
    }

    # 6. Contact info (email, phone) — 10 pts
    has_email = bool(re.search(r'[\w.+-]+@[\w-]+\.[\w.]+', text))
    has_phone = bool(
        re.search(r'(\+?\d[\d\-.\s()]{7,}\d)', text)
    )
    pts = (5 if has_email else 0) + (5 if has_phone else 0)
    score += pts
    details["contact_info"] = {
        "points": pts,
        "max": 10,
        "has_email": has_email,
        "has_phone": has_phone,
    }

    # 7. No ATS-unfriendly elements — 10 pts
    # Heuristics: look for table-like patterns, excessive whitespace columns
    has_table_pattern = bool(
        re.search(r'(\t{2,})|(\s{4,}\S+\s{4,}\S+)', text)
    )
    has_columns = bool(
        re.search(r'(.{20,})\s{6,}(.{20,})', text)
    )
    unfriendly = has_table_pattern or has_columns
    pts = 0 if unfriendly else 10
    score += pts
    details["ats_friendly"] = {
        "points": pts,
        "max": 10,
        "is_clean": not unfriendly,
    }

    return {"structural_score": min(score, 100), "details": details}


# ──────────────────────────────────────────────
#  JSON repair helper
# ──────────────────────────────────────────────
def _try_repair_json(raw: str) -> dict | None:
    """Attempt to fix truncated / slightly malformed JSON from Gemini."""
    # Strip markdown fences
    text = raw.strip()
    if text.startswith("```"):
        text = re.sub(r'^```(?:json)?\s*\n?', '', text)
        text = re.sub(r'\n?```\s*$', '', text)

    # 1. Try direct parse first
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        pass

    # 2. Try closing open brackets / braces
    for suffix in [']}', '"}]}', '"]]}', ']}}', '}', '"}', '"]', '"]}']:
        try:
            return json.loads(text + suffix)
        except json.JSONDecodeError:
            continue

    # 3. Try extracting just the first valid JSON object
    match = re.search(r'\{.*', text, re.DOTALL)
    if match:
        fragment = match.group()
        for suffix in ['', '}', ']}', '"}]}', '"]}']:
            try:
                return json.loads(fragment + suffix)
            except json.JSONDecodeError:
                continue

    return None


# ──────────────────────────────────────────────
#  Content scoring via Gemini
# ──────────────────────────────────────────────
async def compute_content_score(text: str) -> dict:
    """Send resume to Gemini for content quality scoring."""

    # Truncate very long resumes to avoid token overflow
    words = text.split()
    if len(words) > 1500:
        text = " ".join(words[:1500])

    prompt = (
        "You are an ATS resume evaluator. Analyze the resume below.\n"
        "Return ONLY a valid JSON object — no markdown, no explanation.\n"
        "Keep every string under 10 words. Use this exact schema:\n\n"
        '{"content_score": <0-100>, '
        '"strengths": ["<short>", "<short>", "<short>"], '
        '"improvements": ["<short>", "<short>", "<short>"], '
        '"missing_keywords": ["<keyword>", "<keyword>"]}\n\n'
        "Scoring criteria: language quality, achievement framing, "
        "relevance, clarity, professional tone.\n\n"
        f"RESUME:\n{text}"
    )

    try:
        response = await _rate_limited_generate(
            model=MODEL_NAME,
            contents=prompt,
            config=genai.types.GenerateContentConfig(
                temperature=0.3,
                max_output_tokens=2048,
            ),
        )

        raw = response.text.strip()
        result = _try_repair_json(raw)

        if result is None:
            print(f"Gemini content scoring: could not parse JSON.\nRaw: {raw[:300]}")
            raise ValueError("Unparseable JSON from Gemini")

        return {
            "content_score": int(result.get("content_score", 50)),
            "strengths": result.get("strengths", [])[:3],
            "improvements": result.get("improvements", [])[:3],
            "missing_keywords": result.get("missing_keywords", [])[:5],
        }

    except Exception as e:
        print(f"Gemini content scoring error: {e}")
        return {
            "content_score": 50,
            "strengths": ["Resume was submitted successfully"],
            "improvements": ["Could not fully analyze content — try again"],
            "missing_keywords": [],
        }


# ──────────────────────────────────────────────
#  Combined scorer
# ──────────────────────────────────────────────
async def score_resume(text: str) -> dict:
    """Run structural + content scoring and return combined result."""
    structural = compute_structural_score(text)
    content = await compute_content_score(text)

    structural_score = structural["structural_score"]
    content_score = content["content_score"]
    overall_score = round(structural_score * 0.4 + content_score * 0.6)

    return {
        "overall_score": overall_score,
        "structural_score": structural_score,
        "content_score": content_score,
        "strengths": content["strengths"],
        "improvements": content["improvements"],
        "missing_keywords": content["missing_keywords"],
        "structural_details": structural["details"],
    }


# ──────────────────────────────────────────────
#  Quick verification test
# ──────────────────────────────────────────────
if __name__ == "__main__":
    import spacy
    nlp = spacy.load("en_core_web_sm")
    print("spaCy model loaded successfully:", nlp.meta["name"])
