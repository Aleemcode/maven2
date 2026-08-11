from PIL import Image, ImageDraw, ImageFilter

# 1. Load original user photo (100% authentic face & head)
orig_path = "/Users/aleemakinyoola/.gemini/antigravity/brain/d6dcf7a5-50f6-4d7e-ad26-4c3df3e46443/.user_uploaded/media__1785715516627.png"
orig_img = Image.open(orig_path).convert("RGBA")
w, h = orig_img.size

# Create a sleek dark tech hoodie garment layer
hoodie = Image.new("RGBA", (w, h), (0, 0, 0, 0))
draw = ImageDraw.Draw(hoodie)

# Dark charcoal hoodie main body fill
draw.polygon([
    (0, h),
    (0, int(h * 0.46)),
    (int(w * 0.28), int(h * 0.43)),
    (int(w * 0.38), int(h * 0.45)),
    (int(w * 0.62), int(h * 0.45)),
    (int(w * 0.72), int(h * 0.43)),
    (w, int(h * 0.46)),
    (w, h)
], fill=(22, 22, 26, 255))

# Dark hoodie collar hood rim fold
draw.polygon([
    (int(w * 0.28), int(h * 0.43)),
    (int(w * 0.36), int(h * 0.46)),
    (int(w * 0.50), int(h * 0.49)),
    (int(w * 0.64), int(h * 0.46)),
    (int(w * 0.72), int(h * 0.43)),
    (int(w * 0.66), int(h * 0.52)),
    (int(w * 0.50), int(h * 0.55)),
    (int(w * 0.34), int(h * 0.52))
], fill=(36, 36, 42, 255))

# Horizontal tech accent stripe across chest (Dynamic Primary Blue)
draw.rectangle([
    (0, int(h * 0.65)),
    (w, int(h * 0.72))
], fill=(59, 130, 246, 255))

# Create smooth alpha mask isolating your head, face, and beard down to mid-neck
mask = Image.new("L", (w, h), 0)
mask_draw = ImageDraw.Draw(mask)

# Fill exact head contour area
mask_draw.polygon([
    (0, 0),
    (w, 0),
    (w, int(h * 0.45)),
    (int(w * 0.68), int(h * 0.45)),
    (int(w * 0.62), int(h * 0.48)),
    (int(w * 0.38), int(h * 0.48)),
    (int(w * 0.32), int(h * 0.45)),
    (0, int(h * 0.45))
], fill=255)

# Smooth boundary blur
mask = mask.filter(ImageFilter.GaussianBlur(3))

# Composite original image over hoodie
result = Image.composite(orig_img, hoodie, mask)

# Save output
result.convert("RGB").save("/Users/aleemakinyoola/Documents/My Portfolio/public/assets/profile.jpg", "JPEG", quality=98)
print("Updated profile.jpg with exact authentic face over hoodie!")
