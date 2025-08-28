# smart-job-matching
Demo link:https://drive.google.com/file/d/1QaalUupQzDtx5czrI_w7Yww9qhZNqPZ7/view?usp=drivesdk
1. Architecture & Tech Stack
Frontend: React + Tailwind CSS + Framer Motion (UI/UX, landing page, search & upload flows).
Backend: Node.js + Express + MongoDB (REST API, semantic matching logic).
NLP/AI: OpenAI Embeddings for semantic similarity, cosine similarity calculation.
Resume Parsing: mammoth (docx), pdf-parse (pdf), text extraction utilities.
Deployment: Vercel/Netlify (frontend), Render/Heroku (backend), MongoDB Atlas (DB).
2. Semantic Search Implementation
Resumes & job descriptions converted into embeddings (vector representation).
Cosine similarity between query vector and candidate/job vectors.
Supports natural language queries like “data scientist with 3 years of Python experience”.
Ensures broad recall (captures synonyms/semantic matches, e.g., “ML” ~ “Machine Learning”).
Integrated with strict filtering layer for precision.

3. Strict Filtering
Parses query for structured fields: education, degree, university, experience, location.
Example: “IIT undergraduate” → filters: degree=undergraduate, institute=IIT.
Ensures false positives are eliminated (professor ≠ undergraduate).
Can combine with semantic search for hybrid scoring.
Supports dynamic filter addition from recruiter’s intent.

4. Natural Language Query Parsing
Simple NLP regex + keyword mapping for structured fields (education levels, degrees, locations).
Query like “5 years experience in Java in Bangalore” →
experience >= 5,
skills include Java,
location = Bangalore.
Filters passed to DB query + semantic search pipeline.
Adapts dynamically to recruiter input (not hardcoded).
Fallback: semantic-only search if no strict filters are parsed.

5. Resume Parsing
Supported formats: .pdf, .docx, .txt.
Extracted data: skills, education, experience, location.
NLP/regex used to classify education level (undergraduate, postgraduate).
Parsed metadata stored in DB for filtering.
Raw text embeddings generated for semantic similarity.

6. Deployment Instructions
Backend:
Clone repo → cd backend → npm install → set .env with DB + API keys → npm run dev.
Frontend:
Clone repo → cd frontend → npm install → npm run dev.
Database: Setup MongoDB Atlas cluster & update connection string.

Production: Deploy frontend on Netlify/Vercel, backend on Render/Heroku.

Link them in .env.
