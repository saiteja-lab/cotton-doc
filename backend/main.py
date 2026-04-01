import os
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '3'
import argparse
from src.train import train_model
from src.evaluate import evaluate_model
from src.predict import predict_image
from src.dataset import load_data

def main():
    parser = argparse.ArgumentParser(description="Cotton Disease Prediction System")

    parser.add_argument(
        "--mode",
        type=str,
        required=True,
        choices=["train", "eval", "predict"],
        help="Mode to run the script"
    )

    parser.add_argument(
        "--image",
        type=str,
        help="Path to image (required for prediction)"
    )

    args = parser.parse_args()

    if args.mode == "train":
        print("🚀 Training started...")
        train_model()

    elif args.mode == "eval":
        print("📊 Evaluating model...")
        evaluate_model()

    elif args.mode == "predict":
        if not args.image:
            raise ValueError("❌ Please provide --image path for prediction")


        
        # Load class names from training directory directly to avoid keras prints
        import os
        from src.config import TRAIN_DIR
        class_names = sorted([d for d in os.listdir(TRAIN_DIR) if os.path.isdir(os.path.join(TRAIN_DIR, d))])

        result = predict_image(args.image, class_names)
        
        print("\n=== AI Prediction Results ===")
        print(f"✅ Disease Category: {result['class']}")
        print(f"📊 Confidence Score: {result['confidence']:.2f}%")
        
        # New Grad-CAM Feature
        intensity = result.get('intensity', 0.0)
        heatmap_file = result.get('heatmap_file', None)
        
        if intensity > 0:
            if intensity <= 15: severity = "I"
            elif intensity <= 30: severity = "II"
            elif intensity <= 50: severity = "III"
            elif intensity <= 75: severity = "IV"
            else: severity = "V"
                
            print(f"⚠️ Disease Intensity (AI Focus Area): {intensity}%")
            print(f"🚩 Severity Level: {severity} / V")
        else:
            print("🌱 Leaf is predicted to be healthy!")
            
        if heatmap_file:
            print(f"📸 Saved Visual AI Heatmap to: {heatmap_file}\n")
        print("=============================\n")

if __name__ == "__main__":
    main()