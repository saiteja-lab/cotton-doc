# Cotton Disease Detection Project 🌿

This project is a full-stack application for detecting diseases in cotton leaves using Deep Learning. It consists of a FastAPI backend using an EfficientNet model and a React + Vite frontend.

## 📁 Project Structure

- **`backend/`**: FastAPI server, AI model, and prediction logic.
- **`frontend/`**: React application built with Vite and Tailwind CSS.

## 🚀 Getting Started

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv .venv
   source .venv/bin/activate  # On Windows: .venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Start the FastAPI server:
   ```bash
   python -m uvicorn api:app --reload
   ```
   *The API will be available at `http://127.0.0.1:8000`.*

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.example` (if available) and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   VITE_API_BASE_URL=http://127.0.0.1:8000
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
   *The frontend will be available at `http://localhost:5173`.*

## 🧪 Features

- **AI Prediction**: Classifies cotton leaf diseases (Aphids, Armyworm, Bacterial Blight, etc.).
- **Intensity Analysis**: Uses Grad-CAM to localize disease areas and calculate intensity.
- **User Authentication**: Secure login and sign-up with Supabase.
- **Results Dashboard**: View and track disease prediction history.

## 🛠️ Technology Stack

- **Backend**: Python, FastAPI, TensorFlow/Keras (EfficientNet), OpenCV.
- **Frontend**: React, Vite, Tailwind CSS, Supabase Auth.

---
Developed for AI-driven agricultural diagnostics.
