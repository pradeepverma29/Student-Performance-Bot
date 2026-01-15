
# Student Performance Prediction & AI Mentor System

This project is a sophisticated educational tool designed to predict student outcomes and provide automated mentoring using AI.

## Project Structure
- `Frontend/`: React (TSX) + Tailwind + Recharts
- `Service Layer/`: Integrated Gemini API logic (simulating backend capabilities)
- `Backend Implementation/`: FastAPI Python code provided in `backend/main.py`

## Setup & Run Instructions
1. **Prerequisites**: Ensure you have Node.js installed.
2. **Environment**: This application expects an `API_KEY` for Google Gemini.
3. **Execution**:
   - `npm install` (if running locally)
   - `npm start`
4. **Backend (Optional)**:
   - Navigate to the backend folder (if you extract it).
   - `pip install fastapi uvicorn google-generativeai`
   - `uvicorn main:app --reload`

## Internal Gemini Prompts Used
- **Analysis Prompt**: Takes 7 variables (Attendance, GPA, Study Hours, etc.) and uses zero-shot reasoning with `responseSchema` to output a structured JSON containing risk assessment and a 4-week pedagogy-aligned study plan.
- **Chat System Instruction**: Configures the LLM as a data-driven academic coach that speaks directly to the student based on their specific metrics.

## Resume & Interview Points
- **Tech Stack**: Built a full-stack architecture using React, TypeScript, and FastAPI.
- **AI Integration**: Leveraged Google Gemini's advanced reasoning and JSON-mode for deterministic data extraction from unstructured student metrics.
- **UX/UI**: Implemented a responsive dashboard using Recharts for data visualization and a real-time chat interface for persistent user engagement.
- **Pedagogy**: Designed the AI logic to not just "predict" but provide actionable growth through automated study planning and timetabling.

## Example Request/Response
**Request**:
```json
{
  "name": "Alex",
  "attendance": 65,
  "studyHours": 4,
  "pastGPA": 2.2,
  "extracurriculars": 2,
  "sleepHours": 5,
  "socioeconomicStatus": "Low"
}
```

**AI Response**:
- **Risk**: High
- **Grade**: D/F
- **Advice**: "Focus on increasing attendance to 85% and increasing sleep to improve cognitive function."
- **Study Plan**: Week 1 - Core Foundations & Time Management.
