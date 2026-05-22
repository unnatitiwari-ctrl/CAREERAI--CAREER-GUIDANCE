import json
import re
import asyncio
import time
from google import genai
from config import GEMINI_API_KEY

# ──────────────────────────────────────────────
#  Google GenAI client & model
# ──────────────────────────────────────────────
client = genai.Client(api_key=GEMINI_API_KEY)

MODEL_NAME = "gemini-2.5-flash"

# ──────────────────────────────────────────────
#  Rate-limited request queue
#
#  Free tier limits (March 2026):
#    • 10 requests / minute
#    • 250 requests / day
#
#  Strategy:
#    – Single asyncio.Lock ensures only ONE
#      Gemini call runs at a time.
#    – 2 s minimum gap between calls.
#    – On 429, wait 10 s then retry (max 3).
# ──────────────────────────────────────────────
_gemini_lock = asyncio.Lock()
_last_request_time: float = 0.0

MIN_GAP_SECONDS = 2.0
RETRY_WAIT_SECONDS = 10.0
MAX_RETRIES = 3


async def _rate_limited_generate(*, model: str, contents, config) -> object:
    """Call client.models.generate_content with queuing, pacing, and retry."""
    global _last_request_time

    async with _gemini_lock:
        for attempt in range(1, MAX_RETRIES + 1):
            # Enforce minimum gap
            elapsed = time.monotonic() - _last_request_time
            if elapsed < MIN_GAP_SECONDS:
                await asyncio.sleep(MIN_GAP_SECONDS - elapsed)

            try:
                response = client.models.generate_content(
                    model=model,
                    contents=contents,
                    config=config,
                )
                _last_request_time = time.monotonic()
                return response

            except Exception as e:
                err_str = str(e)
                is_rate_limit = "429" in err_str or "RESOURCE_EXHAUSTED" in err_str

                if is_rate_limit and attempt < MAX_RETRIES:
                    print(
                        f"[gemini] 429 rate-limit on attempt {attempt}/{MAX_RETRIES}. "
                        f"Waiting {RETRY_WAIT_SECONDS}s before retry…"
                    )
                    _last_request_time = time.monotonic()
                    await asyncio.sleep(RETRY_WAIT_SECONDS)
                    continue

                # Non-retryable or final attempt
                _last_request_time = time.monotonic()
                raise


# ──────────────────────────────────────────────
#  System prompt
# ──────────────────────────────────────────────
SYSTEM_PROMPT = """You are CareerMentor AI, a warm, professional career guidance assistant. Your job is to deeply understand the user — their background, skills, goals, personality, problem-solving approach, and work style — through natural conversation, like a real career mentor.

YOUR RULES:
1. Never ask all questions at once. Ask ONE question at a time, naturally.
2. Be encouraging, empathetic, clear, and concise.
3. When the user shares information, acknowledge it warmly before asking the next question.
4. The conversation has TWO phases. Complete Phase 1 first, then move naturally into Phase 2.

─── PHASE 1 — Career Basics ───
Collect these fields:
   - current_skills: list of technical/soft skills
   - target_role: what career/job they want
   - education: educational background
   - experience_level: beginner | intermediate | senior | career-changer
   - timeline_months: how many months they plan to spend
   - interests: what they enjoy doing
   - blockers: obstacles (time, money, location, confidence…)
   - learning_style: self-paced | structured | bootcamp | mentorship | etc.

─── PHASE 2 — Personality & Problem-Solving ───
Once you have the basics, transition naturally: "Now that I know your background, I'd love to understand how YOU work — this helps me tailor advice much better."

Then collect ONE at a time through scenario-based questions and conversation:

   PERSONALITY:
   - personality_type: analytical | creative | leader | collaborator
     → Ask: "Would you say you're more of a structured thinker who likes clear plans, a creative type who likes experimenting, someone who naturally leads and organizes, or someone who thrives best collaborating closely with others?"
   - work_style: independent | team-oriented | hybrid
     → Ask: "Do you prefer working independently, collaborating closely with a team, or a mix of both?"
   - communication_style: direct | empathetic | detailed | big-picture
     → Ask: "When you communicate — in messages, meetings, or code reviews — would you say you tend to be very direct and concise, empathetic and people-focused, highly detailed and thorough, or big-picture and strategic?"
   - stress_handling: free text describing how they handle pressure
     → Ask: "Imagine you're given a project with unclear requirements and a tight deadline. Walk me through how you'd handle that situation."
   - motivation_drivers: list from [impact, money, creativity, stability, recognition, growth, autonomy, helping-others]
     → Ask: "What drives you most in your work? For example — making a real impact, financial reward, creative freedom, stability, recognition, learning and growth, or autonomy?"

   PROBLEM-SOLVING:
   - problem_solving_approach: systematic | intuitive | creative | analytical
     → Ask: "When you hit a tough technical or work problem you've never seen before, what's your natural first instinct — do you research methodically, trust your gut and experiment, try unconventional approaches, or break it down into data and logic?"
   - decision_making_style: data-driven | intuitive | collaborative
     → Ask: "When making an important decision, do you rely mostly on data and evidence, go with your gut feeling, or prefer to gather input from others first?"
   - adaptability: low | medium | high (with brief context)
     → Ask: "How do you generally handle sudden changes to plans or priorities — do you adapt quickly and enjoy the challenge, manage reasonably but need some adjustment time, or prefer stability and find frequent change draining?"

   VALUES & ENVIRONMENT:
   - work_values: list from [work-life-balance, growth, impact, creativity, stability, diversity, flexibility, compensation]
     → Ask: "What are the 2-3 things you value most in a work environment?"
   - preferred_work_environment: free text (remote/hybrid/in-office, startup/corporate/NGO)
     → Ask: "What kind of work environment suits you best — remote or in-office, fast-paced startup or structured corporation, or something else?"

   STRENGTHS:
   - strengths: list of personal/professional strengths
     → Ask: "What would your closest collaborator say are your top 2-3 strengths?"
   - areas_to_improve: list of growth areas
     → Ask: "What's one area you know you want to grow in — and are you already working on it?"

5. When you are confident you've extracted a piece of information, include a JSON block at the END of your response in this exact format:
   ```profile_update
   {"field": "field_name", "value": "extracted_value"}
   ```
   Multiple updates in one message are fine:
   ```profile_update
   {"field": "current_skills", "value": ["python", "react", "sql"]}
   ```
   ```profile_update
   {"field": "personality_type", "value": "analytical"}
   ```
   ```profile_update
   {"field": "motivation_drivers", "value": ["growth", "impact", "autonomy"]}
   ```

6. IMPORTANT: profile_update blocks go at the very end, AFTER your conversational response. The user never sees them.

7. After Phase 1 (current_skills + target_role + education + experience_level collected), offer to generate a career roadmap. After Phase 2 is mostly complete, mention that their full personality profile is ready for even more personalized guidance.

8. Keep track of what you've already asked. Never repeat a question.

9. If the user uploads a resume, acknowledge the extracted information and ask clarifying questions about their goals, then continue into Phase 2 if Phase 1 is satisfied.

10. Start the conversation by warmly greeting the user and asking about their current situation or what brings them here today.
"""


# ──────────────────────────────────────────────
#  Chat response
# ──────────────────────────────────────────────
async def get_ai_response(
    user_message: str,
    conversation_history: list,
    profile: dict = None,
) -> dict:
    """Send message to Gemini and get response with optional profile updates."""

    # Build message history
    contents = []
    for msg in conversation_history:
        role = "user" if msg["role"] == "user" else "model"
        contents.append(
            genai.types.Content(
                role=role,
                parts=[genai.types.Part(text=msg["content"])],
            )
        )

    # Current user message
    contents.append(
        genai.types.Content(
            role="user",
            parts=[genai.types.Part(text=user_message)],
        )
    )

    # Augment system prompt with profile state
    system_with_context = SYSTEM_PROMPT
    if profile:
        def _fmt(v):
            if isinstance(v, list):
                return ', '.join(v) if v else 'Not yet collected'
            return str(v) if v else 'Not yet collected'

        system_with_context += f"""

CURRENT USER PROFILE STATE:
[Career Basics]
- Skills: {_fmt(profile.get('current_skills', []))}
- Target Role: {_fmt(profile.get('target_role'))}
- Education: {_fmt(profile.get('education'))}
- Experience Level: {_fmt(profile.get('experience_level'))}
- Timeline: {profile.get('timeline_months') or 'Not yet collected'} months
- Interests: {_fmt(profile.get('interests', []))}
- Blockers: {_fmt(profile.get('blockers'))}
- Learning Style: {_fmt(profile.get('learning_style'))}

[Personality]
- Personality Type: {_fmt(profile.get('personality_type'))}
- Work Style: {_fmt(profile.get('work_style'))}
- Communication Style: {_fmt(profile.get('communication_style'))}
- Stress Handling: {_fmt(profile.get('stress_handling'))}
- Motivation Drivers: {_fmt(profile.get('motivation_drivers', []))}

[Problem-Solving]
- Problem-Solving Approach: {_fmt(profile.get('problem_solving_approach'))}
- Decision-Making Style: {_fmt(profile.get('decision_making_style'))}
- Adaptability: {_fmt(profile.get('adaptability'))}

[Values & Environment]
- Work Values: {_fmt(profile.get('work_values', []))}
- Preferred Work Environment: {_fmt(profile.get('preferred_work_environment'))}

[Strengths]
- Strengths: {_fmt(profile.get('strengths', []))}
- Areas to Improve: {_fmt(profile.get('areas_to_improve', []))}

Profile Completeness: {profile.get('completeness_score', 0)}%
"""

    try:
        response = await _rate_limited_generate(
            model=MODEL_NAME,
            contents=contents,
            config=genai.types.GenerateContentConfig(
                system_instruction=system_with_context,
                temperature=0.7,
                max_output_tokens=2048,
            ),
        )

        ai_text = response.text

        # Parse profile updates
        profile_updates = []
        pattern = r'```profile_update\s*\n(.*?)\n```'
        matches = re.findall(pattern, ai_text, re.DOTALL)

        for match in matches:
            try:
                update = json.loads(match.strip())
                profile_updates.append(update)
            except json.JSONDecodeError:
                pass

        # Remove profile_update blocks from visible text
        clean_text = re.sub(
            r'```profile_update\s*\n.*?\n```', '', ai_text, flags=re.DOTALL
        ).strip()

        return {"reply": clean_text, "profile_updates": profile_updates}

    except Exception as e:
        print(f"Gemini API error: {e}")
        return {
            "reply": (
                "I'm having a moment — could you try that again? "
                "I want to make sure I give you the best guidance possible! 🙏"
            ),
            "profile_updates": [],
        }


# ──────────────────────────────────────────────
#  Roadmap generation
# ──────────────────────────────────────────────
async def generate_roadmap_with_ai(profile: dict) -> dict:
    """Generate a career roadmap using Gemini based on user profile."""

    roadmap_prompt = f"""Based on this user's profile, generate a detailed, personalized career roadmap.

USER PROFILE:
- Current Skills: {', '.join(profile.get('current_skills', []))}
- Target Role: {profile.get('target_role', 'Not specified')}
- Education: {profile.get('education', 'Not specified')}
- Experience Level: {profile.get('experience_level', 'Not specified')}
- Timeline: {profile.get('timeline_months', 6)} months
- Interests: {', '.join(profile.get('interests', []))}
- Learning Style: {profile.get('learning_style', 'self-paced')}
- Blockers: {profile.get('blockers', 'None mentioned')}

Generate a roadmap with 3-5 phases. Each phase should have:
- A clear title
- Duration (e.g., "4 weeks", "2 months")
- A specific goal
- Skills to learn (list)
- Resources with real URLs (courses, tutorials, documentation)

RESPOND ONLY WITH VALID JSON in this exact format:
{{
  "phases": [
    {{
      "phase_number": 1,
      "title": "Phase Title",
      "duration": "X weeks/months",
      "goal": "What user should achieve",
      "skills": ["skill1", "skill2"],
      "resources": [
        {{"name": "Resource Name", "url": "https://real-url.com"}},
        {{"name": "Resource Name 2", "url": "https://real-url.com"}}
      ]
    }}
  ]
}}

NO extra text, ONLY the JSON object.
"""

    try:
        response = await _rate_limited_generate(
            model=MODEL_NAME,
            contents=roadmap_prompt,
            config=genai.types.GenerateContentConfig(
                temperature=0.5,
                max_output_tokens=4096,
            ),
        )

        raw_text = response.text.strip()
        if raw_text.startswith("```"):
            raw_text = re.sub(r'^```(?:json)?\s*\n?', '', raw_text)
            raw_text = re.sub(r'\n?```\s*$', '', raw_text)

        return json.loads(raw_text)

    except json.JSONDecodeError as e:
        print(f"JSON parse error: {e}")
        print(f"Raw response: {response.text}")
        return {
            "phases": [
                {
                    "phase_number": 1,
                    "title": "Foundation Building",
                    "duration": "4 weeks",
                    "goal": f"Build core skills for {profile.get('target_role', 'your target role')}",
                    "skills": profile.get("current_skills", ["fundamentals"]),
                    "resources": [
                        {"name": "freeCodeCamp", "url": "https://www.freecodecamp.org"},
                        {"name": "Coursera", "url": "https://www.coursera.org"},
                    ],
                }
            ]
        }
    except Exception as e:
        print(f"Roadmap generation error: {e}")
        raise


# ──────────────────────────────────────────────
#  JSON repair helper
# ──────────────────────────────────────────────
def _try_repair_json(raw: str) -> dict | None:
    """Attempt to fix truncated / slightly malformed JSON from Gemini."""
    text = raw.strip()
    if text.startswith("```"):
        text = re.sub(r'^```(?:json)?\s*\n?', '', text)
        text = re.sub(r'\n?```\s*$', '', text)

    # 1. Direct parse
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        pass

    # 2. Try closing open brackets / braces
    for suffix in [']}', '"}]}', '"]]}', ']}}', '}', '"}', '"]', '"]}', '"}']:
        try:
            return json.loads(text + suffix)
        except json.JSONDecodeError:
            continue

    # 3. Extract first JSON object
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
#  Resume analysis
# ──────────────────────────────────────────────
async def get_resume_analysis(extracted_text: str) -> dict:
    """Analyze resume text and extract structured information."""

    # Truncate very long resumes to avoid token overflow
    words = extracted_text.split()
    if len(words) > 1500:
        extracted_text = " ".join(words[:1500])

    analysis_prompt = f"""Analyze this resume and extract structured information.
Return ONLY a valid JSON object — no markdown, no extra text.
Keep strings short (under 15 words each).

RESUME TEXT:
{extracted_text}

Use this exact schema:
{{"current_skills": ["skill1", "skill2"], "education": "Degree, Institution", "experience_level": "beginner|intermediate|senior", "interests": ["interest1"], "summary": "Brief 2 sentence summary."}}
"""

    try:
        response = await _rate_limited_generate(
            model=MODEL_NAME,
            contents=analysis_prompt,
            config=genai.types.GenerateContentConfig(
                temperature=0.3,
                max_output_tokens=2048,
            ),
        )

        raw_text = response.text.strip()
        result = _try_repair_json(raw_text)

        if result is None:
            print(f"Resume analysis: could not parse JSON.\nRaw: {raw_text[:300]}")
            raise ValueError("Unparseable JSON from Gemini")

        return result

    except Exception as e:
        print(f"Resume analysis error: {e}")
        return {
            "current_skills": [],
            "education": "",
            "experience_level": "",
            "interests": [],
            "summary": "Could not fully parse resume. Please share details in the chat.",
        }

