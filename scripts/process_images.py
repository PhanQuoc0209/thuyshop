from PIL import Image
import os
import glob

src_dir = r"d:\Pj\Tuixach\extracted_images"
dest_dir = r"d:\Pj\Tuixach\frontend\public\images\products"
os.makedirs(dest_dir, exist_ok=True)

# 870x1883 phone screenshots list
screenshots = [1, 2, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 46, 47, 48, 49]

for i in range(1, 51):
    src_file = os.path.join(src_dir, f"image{i}.jpeg")
    if not os.path.exists(src_file):
        print(f"Warning: {src_file} does not exist")
        continue

    dest_file = os.path.join(dest_dir, f"tui-{i}.jpg")

    with Image.open(src_file) as im:
        w, h = im.size
        if i in screenshots and h > 1500:
            # Crop the central square (0, 506, 870, 1376)
            crop_box = (0, 506, 870, 1376)
            cropped = im.crop(crop_box)
            cropped.save(dest_file, "JPEG", quality=95)
            print(f"Cropped image{i}.jpeg from {w}x{h} to {cropped.size} -> tui-{i}.jpg")
        else:
            im.save(dest_file, "JPEG", quality=95)
            print(f"Copied image{i}.jpeg {w}x{h} -> tui-{i}.jpg")

print(f"\nAll 50 images processed in {dest_dir}")
