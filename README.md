# AI-First HCP CRM Assistant

## Project Overview

The AI-First HCP CRM Assistant is a full-stack web application developed to help medical representatives manage Healthcare Professional (HCP) interactions efficiently. The application allows users to record interactions, generate AI-powered summaries and follow-up recommendations, maintain interaction history, and interact with an AI assistant.

The project is built using **React**, **FastAPI**, **PostgreSQL**, **LangGraph**, and **Groq LLM**.

---

## Features

### User Features

- Secure Login Page
- Dashboard
- Log New HCP Interaction
- View Interaction History
- Edit Existing Interaction
- Update Interaction
- Delete Interaction
- Voice-to-Text Notes using Browser Speech Recognition
- AI-Generated Interaction Summary
- AI-Generated Follow-up Recommendations
- AI Chat Assistant
- Store interaction details in PostgreSQL

---

## AI Features

The application uses LangGraph with the following AI tools:

- Log Interaction
- Edit Interaction
- Summarize Interaction
- Follow-up Recommendation
- HCP Profile Lookup

AI responses are generated using the **Groq Llama 3.3 70B Versatile** model.

---

## Tech Stack

### Frontend

- React.js
- Vite
- Axios
- CSS

### Backend

- FastAPI
- SQLAlchemy
- PostgreSQL
- Pydantic

### AI

- LangGraph
- LangChain
- Groq LLM

---

## Project Structure

```
AI-HCP-CRM
│
├── frontend
│
├── backend
│
└── README.md
```

---

## How to Run the Project

### Backend

1. Navigate to the backend folder

```
cd backend
```

2. Create a virtual environment

```
python -m venv venv
```

3. Activate the virtual environment

Windows

```
venv\Scripts\activate
```

4. Install dependencies

```
pip install -r requirements.txt
```

5. Create a `.env` file and add:

```
DATABASE_URL=your_database_url
GROQ_API_KEY=your_groq_api_key
```

6. Start the FastAPI server

```
uvicorn app.main:app --reload
```

Backend runs at:

```
http://127.0.0.1:8000
```

---

### Frontend

1. Navigate to the frontend folder

```
cd frontend
```

2. Install dependencies

```
npm install
```

3. Start the development server

```
npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

## Application Workflow

1. User logs into the application.
2. User records an HCP interaction.
3. Voice notes can be converted into text using the browser's Speech Recognition API.
4. Interaction details are saved in PostgreSQL.
5. AI generates a summary and follow-up recommendations.
6. Users can edit, update, or delete interactions.
7. The AI Chat Assistant answers CRM-related queries using LangGraph tools.

---

## Key Functionalities

- CRUD operations for HCP interactions
- AI-generated summaries
- AI follow-up recommendations
- Voice-to-text interaction notes
- Chat assistant powered by LangGraph
- PostgreSQL database integration
- Responsive React frontend
- FastAPI REST APIs

---

## Future Enhancements

- Whisper-based Speech-to-Text
- Dashboard Analytics
- PDF Export
- Excel Export
- Advanced Search and Filters
- Authentication with JWT
- Role-Based Access Control

---

## Author

**Rupa Susmitha**
Email:rupasusmitha2003@gmail.com
Gitub:https://github.com/Rupa-Susmitha

## Thank You