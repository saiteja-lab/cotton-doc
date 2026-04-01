import tensorflow as tf
import numpy as np
import cv2

def make_gradcam_heatmap(img_array, model, pred_index=None):
    # Find the last convolutional or activation layer dynamically
    last_conv_layer_name = None
    for layer in reversed(model.layers):
        if len(layer.output_shape) == 4:
            last_conv_layer_name = layer.name
            break
            
    if last_conv_layer_name is None:
        raise ValueError("Could not find a valid 4D convolutional layer for Grad-CAM.")

    grad_model = tf.keras.models.Model(
        [model.inputs], [model.get_layer(last_conv_layer_name).output, model.output]
    )

    with tf.GradientTape() as tape:
        last_conv_layer_output, preds = grad_model(img_array)
        if pred_index is None:
            pred_index = tf.argmax(preds[0])
        class_channel = preds[:, pred_index]

    # Gradient of the highest predicted class wrt the last conv layer
    grads = tape.gradient(class_channel, last_conv_layer_output)
    pooled_grads = tf.reduce_mean(grads, axis=(0, 1, 2))

    last_conv_layer_output = last_conv_layer_output[0]
    heatmap = last_conv_layer_output @ pooled_grads[..., tf.newaxis]
    heatmap = tf.squeeze(heatmap)

    # Normalize the heatmap between 0 and 1
    # Check if max is 0 to avoid NaNs
    heatmap = tf.maximum(heatmap, 0)
    max_heat = tf.math.reduce_max(heatmap)
    if max_heat != 0:
        heatmap = heatmap / max_heat
        
    return heatmap.numpy()

def calculate_disease_intensity_gradcam(img_path, model, class_names):
    """
    Combines the Grad-CAM AI heatmaps with Otsu saturation masking to perfectly 
    calculate what % of the leaf area is triggering the disease prediction classification.
    """
    # 1. Image preparation
    img = cv2.imread(img_path)
    img_rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    img_resized = cv2.resize(img_rgb, (224, 224))
    img_array = np.expand_dims(img_resized, axis=0)
    
    # 2. Extract predictions
    preds = model.predict(img_array, verbose=0)
    pred_index = np.argmax(preds[0])
    predicted_class = class_names[pred_index]
    
    # If the leaf is completely healthy, intensity is zero.
    if "healthy" in predicted_class.lower():
        return 0.0, np.zeros((224, 224))

    # 3. Compute Granular Grad-CAM details
    heatmap = make_gradcam_heatmap(img_array, model, pred_index)
    heatmap_resized = cv2.resize(heatmap, (224, 224))
    
    # 4. Otsu Saturation Background Masking
    hsv = cv2.cvtColor(img_resized, cv2.COLOR_RGB2HSV)
    _, leaf_mask = cv2.threshold(hsv[:, :, 1], 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
    
    kernel = np.ones((5,5), np.uint8)
    leaf_mask = cv2.morphologyEx(leaf_mask, cv2.MORPH_CLOSE, kernel)
    leaf_mask = cv2.morphologyEx(leaf_mask, cv2.MORPH_OPEN, kernel)
    
    # 5. Extract specific spatial areas where the AI strongly focuses
    # A threshold of 0.3 captures the core and edges of the disease spots
    disease_activation_thresh = 0.3
    diseased_mask_heat = (heatmap_resized > disease_activation_thresh).astype(np.uint8) * 255
    
    # Intersect AI activations with the physical leaf (removing background noise)
    diseased_pixels = cv2.countNonZero(cv2.bitwise_and(diseased_mask_heat, leaf_mask))
    total_leaf_pixels = cv2.countNonZero(leaf_mask)
    
    if total_leaf_pixels == 0:
        return 0.0, heatmap_resized
        
    intensity = (diseased_pixels / total_leaf_pixels) * 100.0
    return round(intensity, 2), heatmap_resized

def save_gradcam_visualization(img_path, heatmap, out_path="gradcam_result.jpg"):
    img = cv2.imread(img_path)
    heatmap_resized = cv2.resize(heatmap, (img.shape[1], img.shape[0]))
    
    # Apply JET color map to heatmap
    heatmap_colored = np.uint8(255 * heatmap_resized)
    heatmap_colored = cv2.applyColorMap(heatmap_colored, cv2.COLORMAP_JET)
    
    # Overlay the original image over the heatmap with an alpha blend
    superimposed_img = cv2.addWeighted(heatmap_colored, 0.4, img, 0.6, 0)
    cv2.imwrite(out_path, superimposed_img)
