# Cotton Disease Prediction API 🌿

A state-of-the-art Deep Learning and Computer Vision API over a trained EfficientNet model that instantly classifies cotton leaf diseases, calculates disease intensity using AI spatial gradients (Grad-CAM), and determines the severity level (I - V).

## 🚀 Getting Started

### 1. Install Dependencies
Ensure you have activated your virtual environment explicitly with `.\.venv\Scripts\activate` and then install the required web packages:
```bash
pip install fastapi uvicorn python-multipart
```

### 2. Start the FastAPI Server
To run the live server on your local machine, run the following command from the root project directory:
```bash
python -m uvicorn api:app --reload
```
*The server will start locally on `http://127.0.0.1:8000`.*

---

## 🧪 Testing the API

There are three main ways to test the new prediction endpoint:

### Option 1: The Interactive Web Dashboard (Easiest)
FastAPI automatically generates a beautiful web interface to test your endpoints without having to write any code:
1. Open your browser and go to: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)
2. Expand the green **`POST /predict`** box.
3. Click the **"Try it out"** button situated on the right side.
4. Click **"Choose File"** and upload any cotton leaf image from your computer.
5. Click **"Execute"**. The AI prediction results and metrics will instantly appear below!

### Option 2: Using the Command Line (cURL)
If you prefer the terminal, you can send an image directly to the API using cURL:
```bash
curl -X POST "http://127.0.0.1:8000/predict" \
  -H "accept: application/json" \
  -H "Content-Type: multipart/form-data" \
  -F "file=@image1.jpg"
```
*(Make sure to replace `image1.jpg` with the actual path to your picture).*

### Option 3: Using a Python Script
You can easily interact with the API from any external application or frontend using Python's `requests` library:

```python
import requests

# 1. Provide the URL and the Image
url = "http://127.0.0.1:8000/predict"
image_path = "image1.jpg"

# 2. Send the image to the API
with open(image_path, "rb") as image_file:
    files = {"file": image_file}
    response = requests.post(url, files=files)

# 3. Print the results!
print(response.json())
```

---

## 📊 Example API Response
When the server successfully processes an image, you will receive a clean JSON payload that looks like this:
```json
{
  "prediction": {
    "disease_category": "Aphids",
    "confidence_score": 100.0,
    "is_healthy": false
  },
  "gradcam_analysis": {
    "disease_intensity_percent": 35.74,
    "severity_level": "III",
    "heatmap_saved_at": "gradcam_preview.jpg"
  }
}
```
*(You will also find a newly generated `gradcam_preview.jpg` saved to your desktop highlighting exactly where the AI localized the disease spots!)*
