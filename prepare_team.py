import os
import shutil
import json
import re

# Paths
source_base = "../Team"
target_img_dir = "public/team"
output_json = "data/team.json"

# Ensure targets exist
os.makedirs(target_img_dir, exist_ok=True)
os.makedirs(os.path.dirname(output_json), exist_ok=True)

team_members = []

# Regex patterns
name_pattern = re.compile(r"Name:\s*(.*)")
role_pattern = re.compile(r"Role:\s*(.*)")
info_pattern = re.compile(r"Info:\s*(.*)")

# Iterate directories
for member_dir in sorted(os.listdir(source_base)):
    dir_path = os.path.join(source_base, member_dir)
    if not os.path.isdir(dir_path):
        continue

    # Info parsing
    info_path = os.path.join(dir_path, "info.md")
    if not os.path.exists(info_path):
        print(f"Skipping {member_dir} (no info.md)")
        continue
    
    with open(info_path, 'r') as f:
        content = f.read()
        
    name_match = name_pattern.search(content)
    role_match = role_pattern.search(content)
    info_match = info_pattern.search(content)
    
    name = name_match.group(1).strip() if name_match else member_dir
    role = role_match.group(1).strip() if role_match else "Member"
    bio = info_match.group(1).strip() if info_match else ""
    
    # Image finding
    image_src = None
    for item in os.listdir(dir_path):
        if item.lower().endswith(('.png', '.jpg', '.jpeg', '.webp')):
            image_src = os.path.join(dir_path, item)
            break
            
    slug = member_dir.lower().replace(" ", "_").replace("-", "_")
    image_dest_name = f"{slug}.jpg" # Normalize to jpg or keep original? Let's just copy.
    
    img_url = ""
    if image_src:
        ext = os.path.splitext(image_src)[1]
        image_dest_name = f"{slug}{ext}"
        shutil.copy2(image_src, os.path.join(target_img_dir, image_dest_name))
        img_url = f"/team/{image_dest_name}"
        
    team_members.append({
        "id": slug,
        "name": name,
        "role": role,
        "bio": bio,
        "image": img_url
    })
    print(f"Processed {name}")

# Write JSON
with open(output_json, 'w') as f:
    json.dump(team_members, f, indent=2)

print(f"Saved {len(team_members)} team members to {output_json}")
