import cv2
import numpy as np

def calculate_disease_intensity(img_path):
    """
    Calculates the disease intensity percentage using advanced K-Means Color Clustering 
    and Otsu's Saturation Masking for robust segmentation.
    """
    img = cv2.imread(img_path)
    if img is None:
        raise ValueError(f"Could not read image at {img_path}")
        
    img_rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    
    # 1. Segment leaf from background using Otsu on the Saturation channel
    # Healthy and diseased leaves typically have much higher saturation than backgrounds
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
    s_channel = hsv[:, :, 1]
    
    # Thresholding
    _, leaf_mask = cv2.threshold(s_channel, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
    
    # Clean up the mask using morphological operations
    kernel = np.ones((5,5), np.uint8)
    leaf_mask = cv2.morphologyEx(leaf_mask, cv2.MORPH_CLOSE, kernel)
    leaf_mask = cv2.morphologyEx(leaf_mask, cv2.MORPH_OPEN, kernel)
    
    total_leaf_pixels = cv2.countNonZero(leaf_mask)
    if total_leaf_pixels == 0:
        return 0.0
        
    # 2. Extract only the pixels belonging to the leaf
    leaf_pixels = img_rgb[leaf_mask == 255]
    
    # 3. K-Means Clustering on the leaf pixels to dynamically separate healthy vs diseased parts
    Z = np.float32(leaf_pixels)
    criteria = (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 100, 0.2)
    K = 2 # Healthy Cluster & Diseased Cluster
    _, labels, centers = cv2.kmeans(Z, K, None, criteria, 10, cv2.KMEANS_RANDOM_CENTERS)
    
    # 4. Identify the "Healthy" vs "Diseased" cluster
    # We use the Excess Green (ExG) index. Healthy clusters have higher Green relative to Red/Blue.
    # ExG = 2*G - R - B
    # centers[i] is an array of [R, G, B] because we used img_rgb
    exg_0 = 2 * centers[0][1] - centers[0][0] - centers[0][2]
    exg_1 = 2 * centers[1][1] - centers[1][0] - centers[1][2]
    
    healthy_cluster_idx = 0 if exg_0 > exg_1 else 1
    diseased_cluster_idx = 1 - healthy_cluster_idx
    
    # 5. Calculate percentage of diseased pixels
    diseased_pixels = np.count_nonzero(labels == diseased_cluster_idx)
    intensity_percentage = (diseased_pixels / total_leaf_pixels) * 100.0
    
    return round(intensity_percentage, 2)
