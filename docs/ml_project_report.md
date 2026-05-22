# CareerAI: AI-Powered Career Guidance System
## College Project Report — Machine Learning & AI Implementation

**Project Title:** CareerAI — Intelligent Career Mentor and Resume ATS Analyzer
**Technologies:** Python, FastAPI, React, Google Gemini (LLM), spaCy (NLP), MongoDB

---

## 1. Abstract
Most traditional career guidance platforms rely on rigid, static forms to gather user data, offering generalized pathways maps. **CareerAI** introduces a novel approach using a hybrid Machine Learning architecture. By combining Conversational AI (Large Language Models) with local Natural Language Processing (NLP), the system builds a psychological and professional profile implicitly through natural chat, evaluates resumes using structural matching, and dynamically generates personalized career roadmaps and real-time job recommendations. 

---

## 2. Core Machine Learning & AI Architecture

CareerAI implements a **Hybrid AI Strategy**, balancing cloud computation for complex semantic generation alongside lightweight, local NLP processing for strict structural evaluation.

### A. Large Language Model Integration (LLM) — Google Gemini
Instead of traditional algorithms, the core reasoning engine of the application utilizes **Google Gemini (gemini-1.5-pro)**. The LLM handles three major capabilities:

1. **Conversational Context Extraction (`chat.py` & `profile_builder.py`)** 
   - The user engages in a natural conversation with the AI mentor.
   - The LLM tracks the conversation state to ask follow-up questions, extracting the user's background, current skills, and implicit targets without them filling out a form.
   - Using structured schema generation (`Structued Outputs`), the AI periodically processes the chat history into a strictly formatted JSON profile, isolating `current_skills`, `target_role`, and `experience_level`.

2. **Dynamic Roadmap Generation (`roadmap.py`)**
   - The LLM parses the user's structured profile to generate a customized career learning path.
   - The response includes milestone phases, dynamically mapped resource links, and timeline estimations natively generated as JSON objects.

### B. Natural Language Processing (NLP) — spaCy
For the **Resume ATS (Applicant Tracking System) Scorer**, using an LLM is error-prone, hallucination-heavy, and unsuited for structural grading. Instead, we use local **spaCy (`en_core_web_sm`)**, an industrial-strength NLP library, alongside rule-based text parsers (`resume_scorer.py`).

1. **Text Extraction Pipeline:**
   - Extracts raw content securely from various formats (PDFs using `PyMuPDF`, Word docs using `python-docx`).
2. **Structural & Named Entity Recognition (NER):**
   - The text is tokenized and processed through the spaCy inference model.
   - Custom heuristic algorithms scan for standard structural heuristics, checking to see if critical ATS markers (Education, Experience, Keywords) exist.
3. **Action Verb & Quantifiable Metrics Detection:**
   - Evaluates bullet points by applying rules via NLP matchers to detect presence of active verbs and numeric/percentage data (e.g., "Increased sales by 20%").
4. **Deterministic ATS Score Calculation:**
   - Returns a mathematically sound 0-100 score, heavily penalizing structural flaws that a real-world ATS parser would reject, alongside concrete improvement strings.

---

## 3. Workflow & Data Flow Overview
1. **Implicit Data Collection**: User chats with the LLM. Chat data is stored in MongoDB.
2. **Profile Generation**: An async background NLP/LLM job aggregates the chat and updates the user's Skill Map.
3. **Data Verification**: User uploads Resume --> NLP Pipeline extracts tokens --> validates against the AI-generated Skill Map.
4. **Actionable Output**: A 5-phase career roadmap is generated via LLM to bridge the delta between the NLP Skill Map and the Job Market requirements (fetched via Adzuna API).

## 4. Conclusion
By separating tasks to their most optimal domain (Local NLP for data structure extraction + Cloud LLMs for semantic reasoning and generation), CareerAI provides an efficient, hyper-personalized mentorship experience unmatched by traditional logic-based platforms.
