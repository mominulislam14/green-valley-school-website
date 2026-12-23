# Green Valley School Website

A complete school website with an admin dashboard, built as a practice
project for a fictional school in Rangpur, Bangladesh.

**Live demo:** https://green-valley-school-sepia.vercel.app/

## Features

- Home page with latest notices from the database
- About page with classes, fees, and admission documents
- Public notices page
- Online admission application form
- Contact form
- Admin login with JWT authentication
- Admin dashboard with counts of notices, applications, and messages
- Notice management (create, edit, delete, publish/draft)
- Admission application management with status tracking
- Contact message management with read/unread state
- Mobile-friendly design with hamburger menu

## Tech Stack

- **Frontend:** Next.js (App Router), TypeScript, Tailwind CSS
- **Backend:** FastAPI, SQLAlchemy, Pydantic
- **Database:** PostgreSQL
- **Authentication:** bcrypt password hashing, JWT tokens

## Project Structure

    school-website/
      frontend/   Next.js website
      backend/    FastAPI API

## How to Run

### 1. Database

Create a PostgreSQL database named `school_website`.

### 2. Backend

    cd backend
    python -m venv venv
    venv\Scripts\activate
    pip install -r requirements.txt

Create a `.env` file inside `backend/`:

    DATABASE_URL=postgresql+psycopg2://postgres:YOUR_PASSWORD@localhost:5432/school_website
    SECRET_KEY=your-long-random-secret-key

Create the first admin account:

    python create_admin.py

Optionally add demo data:

    python seed_demo.py

Start the backend:

    uvicorn main:app --reload

API documentation: http://127.0.0.1:8000/docs

### 3. Frontend

    cd frontend
    npm install

Create a `.env.local` file inside `frontend/`:

    NEXT_PUBLIC_API_URL=http://127.0.0.1:8000

Start the frontend:

    npm run dev

Open http://localhost:3000

## Notes

- Green Valley School is fictional. All names, phone numbers, and fees
  are demo data.
- Admin accounts are created only through the local `create_admin.py`
  script. There is no public admin registration.
- A future version may add an AI assistant that answers admission
  questions from approved school information.
