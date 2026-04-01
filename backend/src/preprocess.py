import os
import cv2
from tqdm import tqdm

IMG_SIZE = 224

def preprocess_images(input_dir, output_dir):
    os.makedirs(output_dir, exist_ok=True)

    for category in os.listdir(input_dir):
        cat_path = os.path.join(input_dir, category)
        out_path = os.path.join(output_dir, category)
        os.makedirs(out_path, exist_ok=True)

        for img_name in tqdm(os.listdir(cat_path)):
            img_path = os.path.join(cat_path, img_name)

            try:
                img = cv2.imread(img_path)
                if img is None:
                    continue

                img = cv2.resize(img, (IMG_SIZE, IMG_SIZE))
                cv2.imwrite(os.path.join(out_path, img_name), img)

            except:
                continue