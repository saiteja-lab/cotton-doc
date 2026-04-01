import tensorflow as tf
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from .config import *
from .model import build_model
from .dataset import load_data

def evaluate_model():
    train_data, _ = load_data()
    test_gen = ImageDataGenerator()

    test_data = test_gen.flow_from_directory(
        TEST_DIR,
        target_size=(224, 224),
        batch_size=32,
        class_mode='categorical'
    )

    model = build_model(num_classes=train_data.num_classes)
    model.load_weights(MODEL_PATH)

    loss, acc = model.evaluate(test_data)
    print(f"Test Accuracy: {acc}")