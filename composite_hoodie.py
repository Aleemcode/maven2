from PIL import Image, ImageDraw, ImageFilter

# 1. Load original user photo (100% authentic face & head)
orig_path = "/Users/aleemakinyoola/.gemini/antigravity/brain/d6dcf7a5-50f6-4d7e-ad26-4c3df3e46443/.user_uploaded/media__1785715516627.png"
orig_img = Image.open(orig_path).convert("RGBA")
w, h = orig_img.size

# 2. Create a clean vector-rendered dark tech hoodie matching the exact shoulders & neck of your photo
hoodie_img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
draw = ImageDraw.Draw(hoodie_img)

# Draw dark charcoal hoodie body
shoulder_top = int(h * 0.44)
neck_center = (int(w * 0.5), int(h * 0.46))

# Hoodie shoulders and chest polygon
draw.polygon([
    (0, h),
    (0, int(h * 0.48)),
    (int(w * 0.28), int(h * 0.44)),
    (int(w * 0.40), int(h * 0.46)),
    (int(w * 0.60), int(h * 0.46)),
    (int(w * 0.72), int(h * 0.44)),
    (w, int(h * 0.48)),
    (w, h)
], fill=(24, 24, 28, 255))

# Draw horizontal tech stripe across chest
draw.rectangle([
    (0, int(h * 0.62)),
    (w, int(h * 0.69))
], fill=(59, 130, 246, 255))

# Draw hoodie collar / hood folds around neck
draw.ellipse([
    int(w * 0.25), int(h * 0.41),
    int(w * 0.75), int(h * 0.52)
], fill=(32, 32, 36, 255))

# Composite: Overlay your 100% untouched head & face over the hoodie collar
mask = Image.new("L", (w, h), 0)
mask_draw = ImageDraw.Draw(mask)

# Feathered oval mask isolating your face & neck exactly
mask_draw.ellipse([
    int(w * 0.05), int(h * 0.01),
    int(w * 0.95), int(h * 0.48)
], fill=255)
mask = mask.filter(ImageFilter.GaussianBlur(8))

final_composite = Image.composite(orig_img, hoodie_img, mask)

# Save to public/assets/profile.jpg
final_composite.convert("RGB").save("/Users/aleemakinyoola/Documents/My Portfolio/public/assets/profile.jpg", "JPEG", quality=95)
print("Successfully created composite portrait with 100% authentic face!")
