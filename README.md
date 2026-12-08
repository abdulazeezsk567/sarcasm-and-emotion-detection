## Sentiment Spectrum – NLP Analysis Tool

Advanced NLP-powered tool that detects sarcasm and classifies emotions (joy, sadness, anger, fear, surprise, neutral) from text using pre-trained Hugging Face models, with a React + Vite frontend.

---

## Features

- **Sarcasm detection**: Identifies sarcastic / ironic content using a Cardiff NLP Twitter RoBERTa irony model.
- **Emotion classification**: Classifies emotions using `j-hartmann/emotion-english-distilroberta-base`.
- **Rich analysis payload**:
  - emotion distribution across core emotions
  - overall sentiment score (in [-1, 1])
  - intensity (`low` / `medium` / `high`)
  - extracted key phrases
- **Modern UI**:
  - interactive charts and emotion distribution visualization
  - analysis history
  - toast notifications and tooltips via shadcn-ui

The backend is built with **FastAPI**, and the frontend is built with **React + Vite + TypeScript + Tailwind + shadcn-ui**.

---

## 1. Prerequisites

- **Node.js** (18+ recommended) and **npm**
- **Python** 3.10 (or compatible 3.8+)
- `pip` (Python package manager)
- Internet access for the first run (to download Hugging Face models)

---

## 2. Backend setup (FastAPI)

From the repo root:

```bash
cd backend
pip install -r requirements.txt
python main.py
```

The API will be available at:

- `http://localhost:8000`
- interactive docs: `http://localhost:8000/docs`

> **Note**: The first run will download the pre-trained models and may take a few minutes. Models are cached locally afterwards.

For detailed API behavior, see `backend/README.md`.

---

## 3. Frontend setup (React + Vite)

From the repo root:

```bash
npm install
```

Configure the backend URL for local development:

- Either create a `.env` file in the project root:

```bash
VITE_API_URL=http://localhost:8000
```

- Or run the dev server with the env var inline:

```bash
VITE_API_URL=http://localhost:8000 npm run dev
```

Then start the Vite dev server:

```bash
npm run dev
```

Open the URL printed in the terminal (typically `http://localhost:8080`).

---

## 4. Running the full app locally

You can start both the backend and frontend together with a single command from the repo root:

```bash
npm run dev:all
```

Or start them separately:

1. **Start the backend** (in `backend/`):

   ```bash
   npm run dev:backend
   ```

   *(or inside `backend/`: `python main.py`)*

2. **Start the frontend** (in project root):

   ```bash
   npm run dev
   ```

3. Open the frontend URL (e.g. `http://localhost:8080`) and start analyzing text.  
   Make sure `VITE_API_URL` points to your backend (`http://localhost:8000` for local).

---

## 5. API overview

The backend exposes:

- **POST** `/analyze` – analyze text for sarcasm and emotions.
- **GET** `/health` – simple health check.

See `backend/README.md` for full request/response examples.

---

## 6. Project structure

```text
├── backend/                 # FastAPI backend
│   ├── main.py              # FastAPI application (routes, orchestration)
│   ├── Sarcasm_detection.py # Sarcasm / irony detection model wrapper
│   ├── Emotion_detection.py # Emotion classification model wrapper
│   ├── Dockerfile           # Docker config for Hugging Face Spaces
│   └── requirements.txt     # Python dependencies
├── src/                     # React frontend
│   ├── components/          # UI components (shadcn-ui + custom)
│   ├── hooks/               # Custom React hooks (e.g. text analysis)
│   ├── pages/               # Page components (`Index`, `NotFound`)
│   └── main.tsx             # React entry point
├── public/                  # Static assets
├── vite.config.ts           # Vite config
└── package.json             # Node.js dependencies / scripts
```

---

## 7. Deployment

For a free-tier friendly deployment, this repo is designed to be hosted as:

- **Backend**: Hugging Face Spaces (Docker)
- **Frontend**: Netlify or Vercel (static build)

High-level flow:

1. **Backend on Hugging Face Spaces (Docker)**
   - Create a new Space with **SDK: Docker** and CPU hardware.
   - Upload the contents of `backend/` into the Space **root** so it contains `Dockerfile`, `requirements.txt`, `main.py`, etc.
   - Let Spaces build and run the Docker image; your API base URL will look like: `https://<your-space>.hf.space`.
2. **Frontend on Netlify or Vercel**
   - Build the frontend using:

     ```bash
     npm install
     npm run build
     ```

   - Deploy the `dist` folder to Netlify/Vercel.
   - Set the environment variable `VITE_API_URL` to your Space URL (e.g. `https://<your-space>.hf.space`).

For step-by-step deployment instructions (including smoke tests), see `DEPLOY.md`.

---

## 8. Tech stack

- **Frontend**:
  - Vite
  - TypeScript
  - React
  - shadcn-ui
  - Tailwind CSS
- **Backend**:
  - FastAPI
  - Hugging Face Transformers

