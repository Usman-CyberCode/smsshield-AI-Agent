
import pandas as pd
import joblib
import os

from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import Pipeline
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix
)

print("\n========== SMS SHIELD ==========")
print("Loading SMS dataset...\n")

# 1. Dataset load
dataset_path = os.path.join(
    os.path.dirname(__file__),
    "dataset",
    "SMSSpamCollection"
)

df = pd.read_csv(
    dataset_path,
    sep="\t",
    names=["label", "message"],
    encoding="utf-8"
)

# 2. Data cleaning
df.dropna(inplace=True)
df.drop_duplicates(inplace=True)

print("Dataset loaded successfully!")
print("Total messages:", len(df))
print("\nMessage distribution:")
print(df["label"].value_counts())

# 3. Separate input and output
X = df["message"]
y = df["label"]

# 4. Split dataset
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

# 5. Create ML pipeline
model = Pipeline([
    ("tfidf", TfidfVectorizer(
        lowercase=True,
        stop_words="english"
    )),
    ("classifier", MultinomialNB())
])

# 6. Train model
print("\nTraining Machine Learning model...")
model.fit(X_train, y_train)

# 7. Test model
predictions = model.predict(X_test)

accuracy = accuracy_score(y_test, predictions)

print("\n========== MODEL RESULTS ==========")
print(f"Accuracy: {accuracy * 100:.2f}%")

print("\nClassification Report:")
print(classification_report(y_test, predictions))

print("Confusion Matrix:")
print(confusion_matrix(y_test, predictions))

# 8. Save trained model
model_path = os.path.join(
    os.path.dirname(__file__),
    "model.pkl"
)

joblib.dump(model, model_path)

print("\nModel saved successfully!")
print("Location:", model_path)

# 9. Test custom messages
test_messages = [
    "Congratulations! You won a free prize. Click now!",
    "Hey, how are you? See you tomorrow.",
    "URGENT! Claim your cash reward now."
]

print("\n========== LIVE PREDICTIONS ==========")

for message in test_messages:
    prediction = model.predict([message])[0]
    probability = model.predict_proba([message])[0].max()

    print("\nMessage:", message)
    print("Prediction:", prediction.upper())
    print(f"Confidence: {probability * 100:.2f}%")

print("\n========== TRAINING COMPLETED ==========")
