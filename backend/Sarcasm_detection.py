from transformers import pipeline

# Initialize the sarcasm classifier (zero-shot, ready-to-use)
# Cardiff NLP irony model: LABEL_0 = non-ironic, LABEL_1 = ironic
sarcasm_classifier = pipeline(
    "text-classification",
    model="cardiffnlp/twitter-roberta-base-irony"
)

# Test the classifier (optional - can be removed)
if __name__ == "__main__":
    print(sarcasm_classifier("Yeah right, that was super helpful 🙄"))
