## Sentiment Spectrum Backend API

FastAPI backend that powers the Sentiment Spectrum app. It exposes a single `/analyze` endpoint that:

- detects **sarcasm / irony** using a Cardiff NLP Twitter RoBERTa model
- classifies **emotions** using `j-hartmann/emotion-english-distilroberta-base`
- returns a derived **sentiment score**, **intensity**, and **key phrases**

---

## 1. Requirements

- Python 3.10 (or compatible 3.8+)
- `pip` for installing dependencies
- Internet access on first run (to download Hugging Face models)

The main files are:

- `main.py` – FastAPI app, `/analyze` and `/health` endpoints
- `Emotion_detection.py` – emotion classifier wrapper
- `Sarcasm_detection.py` – sarcasm / irony classifier wrapper
- `requirements.txt` – Python dependencies
- `Dockerfile` – Docker configuration for Hugging Face Spaces

---

## 2. Local setup & running

From the `backend/` directory:

```bash
cd backend
pip install -r requirements.txt
```

Then start the API (simple mode):

```bash
python main.py
```

Or with `uvicorn` directly (recommended for dev / hot reload):

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000` and the interactive docs at `http://localhost:8000/docs`.

> **Note**: On first run the Transformers pipelines will download the models; this can take a few minutes. Subsequent runs are much faster thanks to caching.

---

## 3. API reference

### POST `/analyze`

Analyze a piece of text for sarcasm and emotions.

**Request body**

```json
{
  "text": "Your text here"
}
```

**Successful response (shape)**

```json
{
  "success": true,
  "analysis": {
    "sarcasm": {
      "detected": false,
      "confidence": 0.95,
      "indicators": ["Contextual analysis"]
    },
    "emotion": {
      "primary": "joy",
      "confidence": 0.89,
      "distribution": {
        "joy": 0.89,
        "sadness": 0.05,
        "anger": 0.02,
        "fear": 0.01,
        "surprise": 0.02,
        "neutral": 0.01
      }
    },
    "analysis": {
      "sentiment_score": 0.85,
      "intensity": "high",
      "key_phrases": ["happy", "today"]
    }
  },
  "originalText": "Your text here"
}
```

Possible error responses include:

- `400` – when the `text` field is empty
- `500` – if model inference fails

---

### GET `/health`

Simple health check used by the frontend and deployment platforms.

**Response**

```json
{
  "status": "healthy",
  "message": "API is running"
}
```

---

## 4. How the analysis works (internals)

At a high level, `main.py` orchestrates three pieces of logic:

- **Sarcasm detection** via `sarcasm_classifier` from `Sarcasm_detection.py` using the Cardiff NLP irony model (`LABEL_0` = non‑ironic, `LABEL_1` = ironic). A configurable threshold (default `0.65`) is used to decide if sarcasm is present.
- **Emotion detection** via `detect_emotion` in `Emotion_detection.py`, which wraps the `j-hartmann/emotion-english-distilroberta-base` model and returns all emotion scores sorted by confidence.
- **Post-processing** which:
  - maps raw labels to a fixed set: `joy`, `sadness`, `anger`, `fear`, `surprise`, `neutral`
  - computes a **sentiment score** in [-1, 1] based on the emotion distribution
  - derives an **intensity** level (`low`, `medium`, `high`) from the top emotion confidence
  - extracts simple **key phrases** by removing stop words and taking the most informative tokens

This is all available via the single `/analyze` endpoint.

---

## 5. Environment variables & CORS

The backend itself does not require any special environment variables for local development. When used with the frontend:

- Set `VITE_API_URL` on the frontend (see the root `README.md`) to point at your backend, e.g.:

```bash
VITE_API_URL=http://localhost:8000
```

CORS is already configured in `main.py` to allow all origins (`allow_origins=["*"]`), which is safe enough for this demo app and simplifies hosting on Hugging Face Spaces + Netlify/Vercel.

---

## 6. Deploying this backend to Hugging Face Spaces (Docker)

This backend is designed to run as a **Docker Space** on Hugging Face:

1. Create a new Space and choose:
   - **SDK**: Docker
   - **Hardware**: CPU basic (free tier)
2. Upload the contents of the `backend/` folder to the Space **root**, so that the root of the Space contains at least:
   - `Dockerfile`
   - `requirements.txt`
   - `main.py`
   - `Emotion_detection.py`
   - `Sarcasm_detection.py`
3. Do **not** upload `__pycache__/` folders.
4. The Space will build the Docker image and start `uvicorn` using the `PORT` environment variable as defined in `Dockerfile`.
5. Once running, your API base URL will look like:
   - `https://<your-space-name>.hf.space`
   - Docs at `https://<your-space-name>.hf.space/docs`

For more end‑to‑end deployment guidance (frontend + backend), see `DEPLOY.md` and the root `README.md`.


