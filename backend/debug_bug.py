import tensorflow as tf
from tensorflow.keras.applications import EfficientNetB0
import numpy as np

base_model = EfficientNetB0(weights='imagenet', include_top=False, input_shape=(224, 224, 3))
try:
    print("Normal json:")
    base_model.to_json()
    print("Success")
except Exception as e:
    print("Error:", e)
    
for layer in base_model.layers:
    if type(layer).__name__ == "Normalization":
        # The variables might be stored internally or on the layer
        if hasattr(layer, 'mean'):
            layer.mean = np.array(layer.mean)
        if hasattr(layer, 'variance'):
            layer.variance = np.array(layer.variance)
            
try:
    print("After fix json:")
    base_model.to_json()
    print("Success after fix")
except Exception as e:
    import traceback
    traceback.print_exc()
