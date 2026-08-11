import shutil
import os
import glob

brain_dir = r"C:\Users\JhosepSF\.gemini\antigravity-ide\brain\87244dd7-bdea-4cca-8015-de633f84ad74"
assets_dir = r"C:\Users\JhosepSF\.gemini\antigravity-ide\scratch\chazuta-ancestral\src\assets\images"

mappings = [
    ("pottery_hands_crafting*", "img_2.jpg"),
    ("traditional_tinaja_pot*", "img_3.jpg"),
    ("chazuta_town_landscape*", "img_14.jpg")
]

for pattern, target in mappings:
    search_path = os.path.join(brain_dir, pattern)
    matches = glob.glob(search_path)
    if matches:
        # Get the latest matching file
        latest_match = max(matches, key=os.path.getmtime)
        target_path = os.path.join(assets_dir, target)
        shutil.copy2(latest_match, target_path)
        print(f"Copied {os.path.basename(latest_match)} -> {target}")
    else:
        print(f"No match found for {pattern}")
