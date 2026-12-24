import os
import sys
import base64
from io import BytesIO
from PIL import Image, ImageOps, ImageEnhance
import rembg

input_path = r'C:/Users/ASUS/.gemini/antigravity/brain/a043451d-6092-4c7b-8095-807662ecff13/.user_uploaded/media_1793618547918_c1edb248.jpg'

print(f"Loading {input_path}...", flush=True)
img = Image.open(input_path)
print(f"Image size: {img.size}, mode: {img.mode}", flush=True)

# 1. Background removal using rembg
print("Removing background with rembg...", flush=True)
session = rembg.new_session()
cutout = rembg.remove(img, session=session)

# Ensure RGBA
if cutout.mode != 'RGBA':
    cutout = cutout.convert('RGBA')

# 2. Save full-colour webp
os.makedirs('public/images', exist_ok=True)
colour_path = 'public/images/light.webp'
cutout.save(colour_path, format='WEBP', quality=95)
print(f"Saved {colour_path}", flush=True)

# 3. Create black & white base cut-out (matching Apple/classic aesthetic for the dark base)
r, g, b, a = cutout.split()
rgb = Image.merge('RGB', (r, g, b))
gray = ImageOps.grayscale(rgb)
# Subtle contrast adjustment for crisp monochrome portrait
enhancer = ImageEnhance.Contrast(gray)
gray = enhancer.enhance(1.08)
bw_cutout = Image.merge('RGBA', (gray, gray, gray, a))

dark_path = 'public/images/dark.webp'
bw_cutout.save(dark_path, format='WEBP', quality=95)
print(f"Saved {dark_path}", flush=True)

# Also save copies as hero_portrait_base.webp and hero_portrait_colour.webp
bw_cutout.save('public/images/hero_portrait_base.webp', format='WEBP', quality=95)
cutout.save('public/images/hero_portrait_colour.webp', format='WEBP', quality=95)

# 4. Generate Base64 strings for portfolio.html
def to_base64_webp(im):
    buf = BytesIO()
    im.save(buf, format='WEBP', quality=90)
    return "data:image/webp;base64," + base64.b64encode(buf.getvalue()).decode('ascii')

b64_bw = to_base64_webp(bw_cutout)
b64_colour = to_base64_webp(cutout)

with open('public/images/bilal_b64.json', 'w') as f:
    import json
    json.dump({
        'b64_bw': b64_bw,
        'b64_colour': b64_colour,
        'width': cutout.width,
        'height': cutout.height
    }, f)

print(f"Generated base64 data: BW length {len(b64_bw)}, Colour length {len(b64_colour)}", flush=True)
print("SUCCESS!", flush=True)
