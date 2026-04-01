import os
from .dataset import load_data
from .model import build_model
from .config import *
from tensorflow.keras.callbacks import ModelCheckpoint

def train_model():
    os.makedirs(os.path.dirname(MODEL_PATH), exist_ok=True)
    train_data, val_data = load_data()

    model = build_model(num_classes=train_data.num_classes)

    checkpoint = ModelCheckpoint(
        MODEL_PATH,
        monitor='val_accuracy',
        save_best_only=True,
        save_weights_only=True,
        verbose=1
    )

    history = model.fit(
        train_data,
        validation_data=val_data,
        epochs=EPOCHS,
        callbacks=[checkpoint]
    )