from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Literal
import re

# Import the models
from Sarcasm_detection import sarcasm_classifier
from Emotion_detection import detect_emotion

app = FastAPI(title="Sentiment Spectrum API", version="1.0.0")

# Configure CORS - allow all origins in production (for Hugging Face Spaces)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for Hugging Face Spaces deployment
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TextRequest(BaseModel):
    text: str

class AnalysisResponse(BaseModel):
    success: bool
    analysis: dict
    originalText: str

def extract_key_phrases(text: str) -> List[str]:
    """Extract key phrases from text (simple implementation)"""
    # Remove punctuation and split into words
    words = re.findall(r'\b\w+\b', text.lower())
    # Filter out common stop words
    stop_words = {'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'must', 'can', 'this', 'that', 'these', 'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them'}
    key_words = [w for w in words if w not in stop_words and len(w) > 3]
    # Return top 5 unique words/phrases
    return list(set(key_words))[:5]

def calculate_sentiment_score(emotion_dist: dict) -> float:
    """Calculate sentiment score from emotion distribution (-1 to 1)"""
    # Positive emotions: joy, surprise
    # Negative emotions: sadness, anger, fear
    # Neutral: neutral
    positive = emotion_dist.get('joy', 0) + emotion_dist.get('surprise', 0) * 0.5
    negative = emotion_dist.get('sadness', 0) + emotion_dist.get('anger', 0) + emotion_dist.get('fear', 0)
    neutral = emotion_dist.get('neutral', 0)
    
    # Normalize to -1 to 1 range
    total = positive + negative + neutral
    if total == 0:
        return 0.0
    
    score = (positive - negative) / total
    return round(score, 3)

def determine_intensity(confidence: float) -> Literal['low', 'medium', 'high']:
    """Determine intensity based on confidence score"""
    if confidence >= 0.7:
        return 'high'
    elif confidence >= 0.4:
        return 'medium'
    else:
        return 'low'

def get_sarcasm_indicators(text: str, detected: bool) -> List[str]:
    """Extract linguistic indicators of sarcasm"""
    indicators = []
    text_lower = text.lower()
    
    # Common sarcasm patterns
    if 'yeah right' in text_lower or 'sure' in text_lower:
        indicators.append("Dismissive phrases")
    if '🙄' in text or '😏' in text or '😒' in text:
        indicators.append("Sarcastic emojis")
    if text.count('!') > 2:
        indicators.append("Excessive exclamation marks")
    if any(word in text_lower for word in ['obviously', 'clearly', 'totally', 'absolutely']):
        indicators.append("Overstated affirmations")
    if '?' in text and detected:
        indicators.append("Rhetorical questioning")
    
    return indicators if indicators else ["Contextual analysis"]

@app.post("/analyze", response_model=AnalysisResponse)
async def analyze_text(request: TextRequest):
    try:
        text = request.text.strip()
        
        if not text:
            raise HTTPException(status_code=400, detail="Text is required")
        
        # Run sarcasm detection
        sarcasm_result = sarcasm_classifier(text)[0]
        sarcasm_label = sarcasm_result['label'].lower()
        sarcasm_score = sarcasm_result['score']
        sarcasm_threshold = 0.65  # tune higher to reduce false positives

        # Cardiff model returns LABEL_1 = ironic/sarcastic, LABEL_0 = not
        if ('label_1' in sarcasm_label or 'sarcasm' in sarcasm_label or 'irony' in sarcasm_label) and sarcasm_score >= sarcasm_threshold:
            sarcasm_detected = True
            sarcasm_confidence = sarcasm_score
        elif 'label_0' in sarcasm_label or 'not' in sarcasm_label:
            sarcasm_detected = False
            sarcasm_confidence = 1 - sarcasm_score
        else:
            # Fallback: use score threshold
            sarcasm_detected = sarcasm_score >= sarcasm_threshold
            sarcasm_confidence = sarcasm_score if sarcasm_detected else 1 - sarcasm_score
        
        # Run emotion detection
        emotion_results = detect_emotion(text)
        
        # Map emotion labels to our expected format
        emotion_mapping = {
            'joy': 'joy',
            'happiness': 'joy',
            'sadness': 'sadness',
            'anger': 'anger',
            'fear': 'fear',
            'surprise': 'surprise',
            'neutral': 'neutral',
            'disgust': 'anger',  # Map disgust to anger
            'love': 'joy',  # Map love to joy
        }
        
        # Build emotion distribution
        emotion_distribution = {
            'joy': 0.0,
            'sadness': 0.0,
            'anger': 0.0,
            'fear': 0.0,
            'surprise': 0.0,
            'neutral': 0.0,
        }
        
        primary_emotion = 'neutral'
        primary_confidence = 0.0
        
        for result in emotion_results:
            label = result['label'].lower()
            score = result['score']
            
            # Map the label to our emotion categories
            mapped_emotion = None
            for key, value in emotion_mapping.items():
                if key in label:
                    mapped_emotion = value
                    break
            
            if mapped_emotion:
                emotion_distribution[mapped_emotion] += score

        # Round aggregated distribution values and determine primary emotion
        emotion_distribution = {
            emotion: round(val, 4)
            for emotion, val in emotion_distribution.items()
        }
        primary_emotion, primary_confidence = max(
            emotion_distribution.items(),
            key=lambda item: item[1]
        )
        
        # If no emotion was detected, default to neutral
        if primary_confidence == 0:
            primary_emotion = 'neutral'
            primary_confidence = 1.0
            emotion_distribution['neutral'] = 1.0
        
        # Get sarcasm indicators
        indicators = get_sarcasm_indicators(text, sarcasm_detected)
        
        # Extract key phrases
        key_phrases = extract_key_phrases(text)
        
        # Calculate sentiment score
        sentiment_score = calculate_sentiment_score(emotion_distribution)
        
        # Determine intensity
        intensity = determine_intensity(primary_confidence)
        
        # Build response
        analysis_result = {
            "sarcasm": {
                "detected": sarcasm_detected,
                "confidence": round(sarcasm_confidence, 4),
                "indicators": indicators
            },
            "emotion": {
                "primary": primary_emotion,
                "confidence": round(primary_confidence, 4),
                "distribution": emotion_distribution
            },
            "analysis": {
                "sentiment_score": sentiment_score,
                "intensity": intensity,
                "key_phrases": key_phrases
            }
        }
        
        return AnalysisResponse(
            success=True,
            analysis=analysis_result,
            originalText=text
        )
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")

@app.get("/health")
async def health_check():
    return {"status": "healthy", "message": "API is running"}

if __name__ == "__main__":
    import os
    import uvicorn
    port = int(os.environ.get("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)

