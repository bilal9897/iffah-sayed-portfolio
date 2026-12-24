import os
import sys

print("Checking environment...", flush=True)

try:
    from PIL import Image
    import numpy as np
    print("PIL and NumPy available", flush=True)
except Exception as e:
    print(f"Error loading PIL/numpy: {e}", flush=True)
    sys.exit(1)

# Inspect the background of light.jpeg
img = Image.open('public/images/light.jpeg')
print(f"Loaded light.jpeg with size {img.size}", flush=True)

# Test rembg
try:
    import rembg
    print("rembg imported successfully, creating session...", flush=True)
    # Using new_session if available or default
    session = rembg.new_session()
    print("Session ready. Removing background from light.jpeg...", flush=True)
    out_light = rembg.remove(img, session=session)
    out_light.save('public/images/light.webp', format='WEBP', quality=95)
    out_light.save('public/images/hero_portrait_colour.webp', format='WEBP', quality=95)
    print("light.webp saved successfully!", flush=True)

    print("Removing background from dark.jpeg...", flush=True)
    img_dark = Image.open('public/images/dark.jpeg')
    out_dark = rembg.remove(img_dark, session=session)
    out_dark.save('public/images/dark.webp', format='WEBP', quality=95)
    out_dark.save('public/images/hero_portrait_base.webp', format='WEBP', quality=95)
    print("dark.webp saved successfully!", flush=True)
    print("ALL_DONE", flush=True)
except Exception as e:
    print(f"rembg error: {e}", flush=True)
