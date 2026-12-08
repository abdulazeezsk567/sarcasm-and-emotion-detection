FROM python:3.10-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    HF_HUB_ENABLE_HF_TRANSFER=1 \
    HF_HOME=/data/.huggingface \
    HF_DATASETS_CACHE=/data/.cache/huggingface/datasets \
    TRANSFORMERS_CACHE=/data/.cache/huggingface/transformers \
    PORT=8000

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000

# Use PORT environment variable (Hugging Face Spaces will set this)
CMD sh -c "uvicorn main:app --host 0.0.0.0 --port ${PORT:-8000}"

