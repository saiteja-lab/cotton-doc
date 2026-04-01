# Cotton Disease AI Prediction API

This is a FastAPI-based REST API for predicting cotton leaf diseases from images. It uses a deep learning model to classify the disease, generates a Grad-CAM heatmap to visualize the disease intensity, calculates a severity level, and provides a treatment recommendation using a local Ollama AI engine.

## Features

- **Disease Classification**: Identifies the specific cotton leaf disease from an uploaded image.
- **Grad-CAM Heatmap**: Generates a heatmap showing the regions of the leaf that the model focused on to make its prediction.
- **Severity Level Calculation**: Calculates the intensity of the disease and assigns a severity level (I to V).
- **AI Recommendation Engine**: Uses a local Ollama AI model to generate a custom treatment plan based on the predicted disease and its severity.

## Requirements

- Python 3.x
- FastAPI
- Uvicorn
- TensorFlow/Keras
- OpenCV
- Ollama (for the local recommendation engine)

## Running the API

To start the API server locally, run the following command from the root directory of the project:

```bash
uvicorn api:app --host 0.0.0.0 --port 8000
```
*(Alternatively, you can just run `python api.py`)*

The API will be available at `http://localhost:8000`.
Interactive API documentation (Swagger UI) will be automatically available at `http://localhost:8000/docs`.

## API Endpoints

### 1. Health Check
- **Endpoint**: `GET /`
- **Description**: Verifies that the API server is running.
- **Response**:
  ```json
  {
    "status": "online",
    "message": "Cotton Disease AI API is running. Send POST requests to /predict"
  }
  ```

### 2. Predict Disease
- **Endpoint**: `POST /predict`
- **Description**: Accepts an image file and returns the disease prediction, Grad-CAM analysis, and treatment recommendations.
- **Content-Type**: `multipart/form-data`
- **Parameters**: 
  - `file` (File): The image file of the cotton leaf to analyze. Must have an `image/*` MIME type.
- **Success Response (200 OK)**:
  ```json
  {
    "prediction": {
      "disease_category": "Bacterial_blight",
      "confidence_score": 0.98,
      "is_healthy": false
    },
    "gradcam_analysis": {
      "disease_intensity_percent": 42.5,
      "severity_level": "III",
      "heatmap_base64": "iVBORw0KGgoAAAANSUhEUgAA..."
    },
    "recommendations": {
      "treatment_plan": "..." // Output from the recommendation engine
    }
  }
  ```
- **Error Responses**:
  - **400 Bad Request**: If the uploaded file is not an image (`{"detail": "File must be an image."}`).
  - **500 Internal Server Error**: If the prediction pipeline fails.

## Severity Levels

The API calculates disease severity based on the intensity of the heatmap features:
- `-`: Healthy (0% intensity)
- `I`: Very Low (1% - 15% intensity)
- `II`: Low (16% - 30% intensity)
- `III`: Moderate (31% - 50% intensity)
- `IV`: High (51% - 75% intensity)
- `V`: Very High (76% - 100% intensity)
