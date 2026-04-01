import numpy as np
import cv2
import tensorflow as tf
from .config import *
from .model import build_model

def predict_image(img_path, class_names, heatmap_out="gradcam_preview.jpg"):
    model = build_model(len(class_names))
    model.load_weights(MODEL_PATH).expect_partial()
    
    img = cv2.imread(img_path)
    if img is None:
        raise FileNotFoundError(f"❌ Could not find or open the image file: '{img_path}'. Please check the path and try again.")
    img = cv2.cvtColor(img, cv2.COLOR_BGR2RGB) # EfficientNet expects RGB correctly
    img = cv2.resize(img, (224, 224))

    img = np.expand_dims(img, axis=0)

    preds = model.predict(img, verbose=0)
    
    # Generate Grad-CAM Intelligence
    from .features.gradcam import calculate_disease_intensity_gradcam, save_gradcam_visualization
    intensity, heatmap = calculate_disease_intensity_gradcam(img_path, model, class_names)
    save_gradcam_visualization(img_path, heatmap, heatmap_out)
    
    return {
        "class": class_names[np.argmax(preds)],
        "confidence": float(np.max(preds) * 100),
        "intensity": intensity,
        "heatmap_file": heatmap_out
    }