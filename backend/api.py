import os
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '3'

from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
import shutil
import uuid
from src.config import TRAIN_DIR
from src.predict import predict_image

app = FastAPI(
    title="Cotton Disease AI Prediction API",
    description="Web API for predicting cotton leaf diseases and generating Grad-CAM heatmaps",
    version="1.0.0"
)

# Add CORS Middleware to allow requests from the frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins (change this to your frontend URL in production)
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods (GET, POST, etc.)
    allow_headers=["*"],  # Allows all headers
)

# Load class names globally on startup so we don't read the disk on every single request
CLASS_NAMES = sorted([d for d in os.listdir(TRAIN_DIR) if os.path.isdir(os.path.join(TRAIN_DIR, d))])

def get_severity_level(intensity):
    if intensity == 0:
        return "-"
    elif intensity <= 15:
        return "I"
    elif intensity <= 30:
        return "II"
    elif intensity <= 50:
        return "III"
    elif intensity <= 75:
        return "IV"
    else:
        return "V"

@app.get("/")
def read_root():
    return {"status": "online", "message": "Cotton Disease AI API is running. Send POST requests to /predict"}

@app.post("/predict")
async def predict_endpoint(file: UploadFile = File(...)):
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image.")

    # Create unique temporary filenames to handle concurrent requests safely
    temp_filename = f"temp_{uuid.uuid4().hex}_{file.filename}"
    heatmap_filename = f"heatmap_{uuid.uuid4().hex}_{file.filename}.jpg"
    
    try:
        # Save the uploaded file to disk temporarily
        with open(temp_filename, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
            
        # Run the AI predict pipeline 
        result = predict_image(temp_filename, CLASS_NAMES, heatmap_out=heatmap_filename)
        
        # Base64 encode the heatmap image so it can be sent over the JSON API
        import base64
        heatmap_base64 = ""
        if os.path.exists(heatmap_filename):
            with open(heatmap_filename, "rb") as image_file:
                heatmap_base64 = base64.b64encode(image_file.read()).decode('utf-8')
        
        # Calculate Severity Level
        intensity = result.get("intensity", 0.0)
        severity = get_severity_level(intensity) if intensity > 0 else "Healthy"
        
        # New Feature: Local Ollama AI Recommendation Engine
        from src.recommendation_engine.generator import get_treatment_plan
        # Feel free to change model_name dynamically or via request parameters!
        treatment_plan = get_treatment_plan(result["class"], severity)
        
        # Format API Response
        api_response = {
            "prediction": {
                "disease_category": result["class"],
                "confidence_score": round(result["confidence"], 2),
                "is_healthy": intensity == 0.0
            },
            "gradcam_analysis": {
                "disease_intensity_percent": intensity,
                "severity_level": severity,
                "heatmap_base64": heatmap_base64
            },
            "recommendations": treatment_plan
        }
        
        return JSONResponse(content=api_response)
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")
        
    finally:
        # Clean up all temporary files!
        if os.path.exists(temp_filename):
            os.remove(temp_filename)
        if os.path.exists(heatmap_filename):
            os.remove(heatmap_filename)

if __name__ == "__main__":
    print("🚀 Starting FastAPI Server...")
    uvicorn.run(app, host="0.0.0.0", port=8000)
