from transformers import pipeline

# Initialize the emotion classifier
# This will download the model on first run
emotion_classifier = pipeline(
    "text-classification",
    model="j-hartmann/emotion-english-distilroberta-base",
    return_all_scores=True
)

def detect_emotion(text):
    """
    Detect emotions in the given text.
    
    Args:
        text: Input text to analyze
        
    Returns:
        List of emotion results sorted by confidence (highest first)
    """
    results = emotion_classifier(text)[0]
    # Sort by highest confidence
    results = sorted(results, key=lambda x: x['score'], reverse=True)
    return results

# Test the classifier (optional - can be removed)
if __name__ == "__main__":
    text = "I am extremely happy today!"
    print(detect_emotion(text))
