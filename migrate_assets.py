import os
import shutil

# Paths
source_dir = "../Assets/ezgif stem racing"
target_dir = "public/sequence"

# Ensure target exists
os.makedirs(target_dir, exist_ok=True)

# list files
files = sorted([f for f in os.listdir(source_dir) if f.endswith('.jpg')])

for i, filename in enumerate(files):
    src = os.path.join(source_dir, filename)
    dst = os.path.join(target_dir, f"frame_{i}.jpg")
    shutil.copy2(src, dst)
    print(f"Copied {filename} to frame_{i}.jpg")

print(f"Processed {len(files)} frames.")
