
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
import joblib
from pathlib import Path

# Initialize FastAPI
app = FastAPI(
    title="SMS Shield API",
    description="AI-powered SMS Spam Detection API",
    version="1.0.0"
)

# Allow frontend connection
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load trained ML model
BASE_DIR = Path(__file__).resolve().parent.parent
MODEL_PATH = BASE_DIR / "ml-model" / "model.pkl"

model = joblib.load(MODEL_PATH)


# Request format
class SMSRequest(BaseModel):
    message: str = Field(min_length=1, max_length=5000)


# Home route
@app.get("/")
def home():
    return {
        "message": "Welcome to SMS Shield API",
        "status": "Running"
    }


# Prediction route
@app.post("/predict")
def predict_sms(data: SMSRequest):

    message = data.message.strip()

    if not message:
        return {
            "error": "Please enter an SMS message"
        }

    # Predict message
    prediction = model.predict([message])[0]

    # Get prediction confidence
    probabilities = model.predict_proba([message])[0]
    confidence = float(max(probabilities)) * 100

    # Convert ham to normal
    result = "SPAM" if prediction == "spam" else "NORMAL"

    return {
        "message": message,
        "prediction": result,
        "confidence": round(confidence, 2),
        "is_spam": prediction == "spam"
    }
