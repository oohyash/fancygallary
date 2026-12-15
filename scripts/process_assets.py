#!/usr/bin/env python3
"""
Curate, crop, color-grade, sharpen, and cleanly rename Fancy Gallery assets.
Moves raw source files into assets/_raw_originals/ safely so nothing is lost,
and outputs web-optimized 4:5 / target-aspect images into categorized folders.
"""

import math
import os
import shutil
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageOps

ROOT = "/Users/yash/Personal/fancygallary"
ASSETS_DIR = os.path.join(ROOT, "assets")
RAW_DIR = os.path.join(ASSETS_DIR, "_raw_originals")
IMP_DIR = os.path.join(ROOT, "imp images")

CATEGORY_DIRS = [
    "brand",
    "caps",
    "goggles",
    "chains-rings",
    "balis-piercing",
    "perfumes-gifts",
    "tattoos",
]


def archive_raw_assets():
    os.makedirs(RAW_DIR, exist_ok=True)
    skip = set(CATEGORY_DIRS + ["_raw_originals"])
    moved = 0
    for entry in os.listdir(ASSETS_DIR):
        if entry in skip or entry.startswith("."):
            continue
        src = os.path.join(ASSETS_DIR, entry)
        dst = os.path.join(RAW_DIR, entry)
        if os.path.isfile(src):
            shutil.move(src, dst)
            moved += 1
    print(f"Archived {moved} raw files to {RAW_DIR}")


def crop_rel(im: Image.Image, box_rel):
    """Crop image using relative coordinates (left, top, right, bottom) in [0, 1]."""
    w, h = im.size
    l = max(0, min(w - 1, int(round(box_rel[0] * w))))
    t = max(0, min(h - 1, int(round(box_rel[1] * h))))
    r = max(l + 2, min(w, int(round(box_rel[2] * w))))
    b = max(t + 2, min(h, int(round(box_rel[3] * h))))
    return im.crop((l, t, r, b))


def fit_aspect(im: Image.Image, target_w: int, target_h: int, mode: str = "cover", pad_color=(16, 16, 22)):
    """Resize/crop or pad image cleanly to exact target dimensions."""
    if mode == "cover":
        return ImageOps.fit(im, (target_w, target_h), method=Image.Resampling.LANCZOS, centering=(0.5, 0.5))
    elif mode == "blur_fill":
        bg = ImageOps.fit(im, (target_w, target_h), method=Image.Resampling.LANCZOS, centering=(0.5, 0.5))
        bg = bg.filter(ImageFilter.GaussianBlur(radius=28))
        bg = ImageEnhance.Brightness(bg).enhance(0.45)
        inner = im.copy()
        inner.thumbnail((int(target_w * 0.94), int(target_h * 0.88)), Image.Resampling.LANCZOS)
        x = (target_w - inner.width) // 2
        y = (target_h - inner.height) // 2
        bg.paste(inner, (x, y))
        return bg
    elif mode == "contain":
        bg = Image.new("RGB", (target_w, target_h), pad_color)
        inner = im.copy()
        inner.thumbnail((int(target_w * 0.9), int(target_h * 0.9)), Image.Resampling.LANCZOS)
        x = (target_w - inner.width) // 2
        y = (target_h - inner.height) // 2
        bg.paste(inner, (x, y))
        return bg
    else:
        im_copy = im.copy()
        im_copy.thumbnail((target_w, target_h), Image.Resampling.LANCZOS)
        return im_copy


def enhance_photo(im: Image.Image, contrast=1.08, color=1.10, brightness=1.02, sharp=True, autocontrast_cutoff=0.5):
    if autocontrast_cutoff > 0:
        im = ImageOps.autocontrast(im, cutoff=autocontrast_cutoff)
    if brightness != 1.0:
        im = ImageEnhance.Brightness(im).enhance(brightness)
    if contrast != 1.0:
        im = ImageEnhance.Contrast(im).enhance(contrast)
    if color != 1.0:
        im = ImageEnhance.Color(im).enhance(color)
    if sharp:
        im = im.filter(ImageFilter.UnsharpMask(radius=1.2, percent=95, threshold=3))
    return im


def sample_edge_color(im: Image.Image):
    """Sample corner pixel average to pad studio white/light shots seamlessly."""
    w, h = im.size
    pts = [(4, 4), (w - 5, 4), (4, h - 5), (w - 5, h - 5)]
    cols = [im.getpixel(p) for p in pts]
    avg = tuple(sum(c[i] for c in cols) // len(cols) for i in range(3))
    return avg


def process_all():
    for d in CATEGORY_DIRS:
        os.makedirs(os.path.join(ASSETS_DIR, d), exist_ok=True)

    specs = [
        # --- BRAND ---
        {
            "src": os.path.join(IMP_DIR, "fancy gallery logo.jpeg"),
            "dst": "brand/fancy-gallery-logo.jpg",
            "size": (800, 800),
            "mode": "cover",
            "enhance": dict(contrast=1.04, color=1.05, brightness=1.0, sharp=True, autocontrast_cutoff=0),
        },
        {
            "src": os.path.join(IMP_DIR, "insta qr code.jpeg"),
            "dst": "brand/fancy-gallery-instagram-qr.jpg",
            "size": (720, 1005),
            "mode": "cover",
            "enhance": dict(contrast=1.03, color=1.04, brightness=1.0, sharp=True, autocontrast_cutoff=0),
        },
        {
            "src": os.path.join(RAW_DIR, "owner abhijeet kadam 3.jpeg"),
            "dst": "brand/owner-abhijeet-kadam-portrait.jpg",
            "crop": (0.20, 0.04, 0.80, 0.98),
            "size": (800, 1000),
            "mode": "cover",
            "enhance": dict(contrast=1.10, color=1.08, brightness=1.04, sharp=True, autocontrast_cutoff=0.4),
        },
        {
            "src": os.path.join(RAW_DIR, "owner abhijeet kadam 5.jpeg"),
            "dst": "brand/fancy-gallery-shop-interior.jpg",
            "crop": (0.02, 0.04, 0.98, 0.94),
            "size": (1200, 750),
            "mode": "cover",
            "enhance": dict(contrast=1.09, color=1.10, brightness=1.03, sharp=True, autocontrast_cutoff=0.4),
        },
        {
            "src": os.path.join(RAW_DIR, "fancy gallary cap.jpeg"),
            "dst": "brand/fancy-gallery-signature-cap.jpg",
            "crop": (0.02, 0.02, 0.98, 0.72),
            "size": (800, 1000),
            "mode": "cover",
            "enhance": dict(contrast=1.12, color=1.15, brightness=1.02, sharp=True, autocontrast_cutoff=0.4),
        },

        # --- CAPS ---
        {
            "src": os.path.join(RAW_DIR, "caps 1.jpeg"),
            "dst": "caps/caps-streetwear-blue-white-grid.jpg",
            "crop": (0.03, 0.02, 0.97, 0.98),
            "size": (800, 1000),
            "mode": "cover",
            "enhance": dict(contrast=1.08, color=1.10, brightness=1.02, sharp=True, autocontrast_cutoff=0.3),
        },
        {
            "src": os.path.join(RAW_DIR, "image 6.jpeg"),
            "dst": "caps/caps-designer-black-gold-circle.jpg",
            "crop": (0.04, 0.03, 0.96, 0.97),
            "size": (800, 1000),
            "mode": "cover",
            "enhance": dict(contrast=1.08, color=1.08, brightness=1.01, sharp=True, autocontrast_cutoff=0.2),
        },
        {
            "src": os.path.join(RAW_DIR, "cap 8.jpeg"),
            "dst": "caps/cap-black-rebel-distressed-denim.jpg",
            "crop": (0.02, 0.14, 0.98, 0.88),
            "size": (800, 1000),
            "mode": "cover",
            "enhance": dict(contrast=1.12, color=1.08, brightness=1.04, sharp=True, autocontrast_cutoff=0.4),
        },
        {
            "src": os.path.join(RAW_DIR, "cap 3.jpeg"),
            "dst": "caps/cap-cr7-red-black-street.jpg",
            "crop": (0.05, 0.16, 0.95, 0.86),
            "size": (800, 1000),
            "mode": "cover",
            "enhance": dict(contrast=1.10, color=1.14, brightness=1.03, sharp=True, autocontrast_cutoff=0.4),
        },
        {
            "src": os.path.join(RAW_DIR, "cap image 4.jpeg"),
            "dst": "caps/caps-vr46-neon-racing-edition.jpg",
            "crop": (0.0, 0.0, 1.0, 1.0),
            "size": (800, 1000),
            "mode": "contain_edge",
            "enhance": dict(contrast=1.08, color=1.12, brightness=1.02, sharp=True, autocontrast_cutoff=0.2),
        },
        {
            "src": os.path.join(RAW_DIR, "cap image 2.jpeg"),
            "dst": "caps/caps-urban-monogram-lineup.jpg",
            "crop": (0.14, 0.04, 0.86, 0.96),
            "size": (800, 1000),
            "mode": "contain_edge",
            "enhance": dict(contrast=1.08, color=1.08, brightness=1.02, sharp=True, autocontrast_cutoff=0.3),
        },

        # --- GOGGLES ---
        {
            "src": os.path.join(RAW_DIR, "googles 7.jpeg"),
            "dst": "goggles/goggles-aviator-wayfarer-tower.jpg",
            "crop": (0.12, 0.02, 0.88, 0.94),
            "size": (800, 1000),
            "mode": "cover",
            "enhance": dict(contrast=1.14, color=1.12, brightness=1.02, sharp=True, autocontrast_cutoff=0.5),
        },
        {
            "src": os.path.join(RAW_DIR, "ray ban.jpeg"),
            "dst": "goggles/goggles-classic-dark-wayfarer.jpg",
            "crop": (0.06, 0.08, 0.94, 0.88),
            "size": (800, 1000),
            "mode": "blur_fill",
            "enhance": dict(contrast=1.14, color=1.08, brightness=1.03, sharp=True, autocontrast_cutoff=0.5),
        },
        {
            "src": os.path.join(RAW_DIR, "premium googels.jpeg"),
            "dst": "goggles/goggles-transparent-square-frames.jpg",
            "crop": (0.06, 0.02, 0.94, 0.98),
            "size": (800, 1000),
            "mode": "blur_fill",
            "enhance": dict(contrast=1.12, color=1.06, brightness=1.04, sharp=True, autocontrast_cutoff=0.4),
        },
        {
            "src": os.path.join(RAW_DIR, "rayban meta smart googles.jpeg"),
            "dst": "goggles/goggles-audio-smart-glasses.jpg",
            "crop": (0.12, 0.02, 0.86, 0.98),
            "size": (800, 1000),
            "mode": "cover",
            "enhance": dict(contrast=1.10, color=1.08, brightness=1.04, sharp=True, autocontrast_cutoff=0.4),
        },

        # --- CHAINS, RINGS & KADA ---
        {
            "src": os.path.join(RAW_DIR, "image 3.jpeg"),
            "dst": "chains-rings/chain-silver-herringbone-layered.jpg",
            # Crop cleanly away from "VAMA HERRINGBONE CHAIN", "2mm/3mm/4mm/5mm", and bottom text!
            "crop": (0.50, 0.11, 1.00, 0.58),
            "size": (800, 1000),
            "mode": "cover",
            "enhance": dict(contrast=1.16, color=1.04, brightness=1.03, sharp=True, autocontrast_cutoff=0.4),
        },
        {
            "src": os.path.join(RAW_DIR, "image chain 2.jpeg"),
            "dst": "chains-rings/chain-heavy-silver-cuban-wrist.jpg",
            "crop": (0.14, 0.04, 0.86, 0.96),
            "size": (800, 1000),
            "mode": "cover",
            "enhance": dict(contrast=1.14, color=1.06, brightness=1.02, sharp=True, autocontrast_cutoff=0.4),
        },
        {
            "src": os.path.join(RAW_DIR, "image chain.jpeg"),
            "dst": "chains-rings/chain-gold-twisted-rope.jpg",
            "crop": (0.06, 0.22, 0.94, 0.82),
            "size": (800, 1000),
            "mode": "cover",
            "enhance": dict(contrast=1.12, color=1.14, brightness=1.02, sharp=True, autocontrast_cutoff=0.4),
        },
        {
            "src": os.path.join(RAW_DIR, "imagee something.jpeg"),
            "dst": "chains-rings/chain-biker-jeans-pocket-cross.jpg",
            "crop": (0.04, 0.02, 0.96, 0.98),
            "size": (800, 1000),
            "mode": "cover",
            "enhance": dict(contrast=1.12, color=1.08, brightness=1.02, sharp=True, autocontrast_cutoff=0.4),
        },
        {
            "src": os.path.join(RAW_DIR, "skull bracelet image.jpeg"),
            "dst": "chains-rings/bracelet-silver-double-skull-clasp.jpg",
            "crop": (0.02, 0.02, 0.98, 0.98),
            "size": (800, 1000),
            "mode": "contain_edge",
            "enhance": dict(contrast=1.12, color=1.04, brightness=1.02, sharp=True, autocontrast_cutoff=0.2),
        },
        {
            "src": os.path.join(RAW_DIR, "iamge 4.jpeg"),
            "dst": "chains-rings/bracelet-gold-black-clover-charm.jpg",
            "crop": (0.08, 0.02, 0.92, 0.98),
            "size": (800, 1000),
            "mode": "cover",
            "enhance": dict(contrast=1.10, color=1.12, brightness=1.02, sharp=True, autocontrast_cutoff=0.3),
        },
        {
            "src": os.path.join(RAW_DIR, "image 5.jpeg"),
            "dst": "chains-rings/bracelet-matte-black-white-beads.jpg",
            "crop": (0.02, 0.04, 0.98, 0.96),
            "size": (800, 1000),
            "mode": "cover",
            "enhance": dict(contrast=1.12, color=1.06, brightness=1.02, sharp=True, autocontrast_cutoff=0.3),
        },
        {
            "src": os.path.join(RAW_DIR, "kada.jpeg"),
            "dst": "chains-rings/kada-heavy-steel-mens-collection.jpg",
            "crop": (0.24, 0.14, 0.86, 0.88),
            "size": (800, 1000),
            "mode": "cover",
            "enhance": dict(contrast=1.16, color=1.06, brightness=1.03, sharp=True, autocontrast_cutoff=0.5),
        },
        {
            "src": os.path.join(RAW_DIR, "rings 6.jpeg"),
            "dst": "chains-rings/rings-gold-black-signet-tray.jpg",
            "crop": (0.11, 0.07, 0.93, 0.93),
            "size": (800, 1000),
            "mode": "cover",
            "enhance": dict(contrast=1.15, color=1.10, brightness=1.02, sharp=True, autocontrast_cutoff=0.5),
        },

        # --- BALIS & PIERCING ---
        {
            "src": os.path.join(RAW_DIR, "image 7.jpeg"),
            "dst": "balis-piercing/bali-diamond-crystal-barbell-studs.jpg",
            "crop": (0.10, 0.02, 0.90, 0.98),
            "size": (800, 1000),
            "mode": "cover",
            "enhance": dict(contrast=1.12, color=1.06, brightness=1.02, sharp=True, autocontrast_cutoff=0.3),
        },
        {
            "src": os.path.join(RAW_DIR, "image 9.jpeg"),
            "dst": "balis-piercing/bali-stainless-silver-hoop-set.jpg",
            "crop": (0.04, 0.02, 0.96, 0.98),
            "size": (800, 1000),
            "mode": "contain_edge",
            "enhance": dict(contrast=1.10, color=1.04, brightness=1.02, sharp=True, autocontrast_cutoff=0.2),
        },
        {
            "src": os.path.join(RAW_DIR, "bali imahe.jpeg"),
            "dst": "balis-piercing/bali-gold-ear-hoop-piercing-look.jpg",
            "crop": (0.08, 0.04, 0.92, 0.68),
            "size": (800, 1000),
            "mode": "cover",
            "enhance": dict(contrast=1.10, color=1.10, brightness=1.04, sharp=True, autocontrast_cutoff=0.4),
        },
        {
            "src": os.path.join(RAW_DIR, "bali 4.jpeg"),
            "dst": "balis-piercing/bali-black-zirconia-studs-display.jpg",
            "crop": (0.00, 0.06, 0.43, 0.94),
            "size": (800, 1000),
            "mode": "cover",
            "enhance": dict(contrast=1.16, color=1.08, brightness=1.03, sharp=True, autocontrast_cutoff=0.5),
        },

        # --- PERFUMES, GIFTS & RIDING ---
        {
            "src": os.path.join(RAW_DIR, "something 9.jpeg"),
            "dst": "perfumes-gifts/perfume-pocket-luxury-fragrance-rack.jpg",
            "crop": (0.07, 0.14, 0.94, 0.95),
            "size": (800, 1000),
            "mode": "cover",
            "enhance": dict(contrast=1.12, color=1.14, brightness=1.03, sharp=True, autocontrast_cutoff=0.4),
        },
        {
            "src": os.path.join(RAW_DIR, "rose.jpeg"),
            "dst": "perfumes-gifts/gift-romantic-red-rose-keepsake.jpg",
            "crop": (0.06, 0.03, 0.83, 0.98),
            "size": (800, 1000),
            "mode": "cover",
            "enhance": dict(contrast=1.12, color=1.18, brightness=1.02, sharp=True, autocontrast_cutoff=0.4),
        },
        {
            "src": os.path.join(RAW_DIR, "premium wallets.jpeg"),
            "dst": "perfumes-gifts/wallets-branded-gift-box-set.jpg",
            "crop": (0.04, 0.02, 0.96, 0.96),
            "size": (800, 1000),
            "mode": "blur_fill",
            "enhance": dict(contrast=1.12, color=1.12, brightness=1.02, sharp=True, autocontrast_cutoff=0.4),
        },
        {
            "src": os.path.join(RAW_DIR, "belts 2.jpeg"),
            "dst": "perfumes-gifts/belts-designer-buckle-leather-row.jpg",
            "crop": (0.24, 0.04, 0.90, 0.96),
            "size": (800, 1000),
            "mode": "cover",
            "enhance": dict(contrast=1.14, color=1.10, brightness=1.03, sharp=True, autocontrast_cutoff=0.5),
        },
        {
            "src": os.path.join(RAW_DIR, "boad earbuds.jpeg"),
            "dst": "perfumes-gifts/earbuds-wireless-nirvana-bass.jpg",
            "crop": (0.27, 0.05, 0.85, 0.95),
            "size": (800, 1000),
            "mode": "cover",
            "enhance": dict(contrast=1.12, color=1.08, brightness=1.02, sharp=True, autocontrast_cutoff=0.4),
        },
        {
            "src": os.path.join(RAW_DIR, "monster bike gloves.jpeg"),
            "dst": "perfumes-gifts/biker-monster-gloves-riding-gear.jpg",
            "crop": (0.12, 0.17, 0.88, 0.83),
            "size": (800, 1000),
            "mode": "cover",
            "enhance": dict(contrast=1.14, color=1.16, brightness=1.03, sharp=True, autocontrast_cutoff=0.5),
        },
        {
            "src": os.path.join(RAW_DIR, "keychains kja.jpeg"),
            "dst": "perfumes-gifts/keychain-royal-enfield-rider-strap.jpg",
            "crop": (0.08, 0.08, 0.92, 0.88),
            "size": (800, 1000),
            "mode": "cover",
            "enhance": dict(contrast=1.12, color=1.12, brightness=1.03, sharp=True, autocontrast_cutoff=0.4),
        },
        {
            "src": os.path.join(RAW_DIR, "chains 2.jpeg"),
            "dst": "chains-rings/chain-evil-eye-black-cord-pendant.jpg",
            "crop": (0.24, 0.22, 0.78, 0.74),
            "size": (800, 1000),
            "mode": "cover",
            "enhance": dict(contrast=1.10, color=1.14, brightness=1.03, sharp=True, autocontrast_cutoff=0.3),
        },
        {
            "src": os.path.join(RAW_DIR, "og leather wallet.jpeg"),
            "dst": "perfumes-gifts/wallet-motrix-original-leather.jpg",
            "crop": (0.02, 0.14, 0.76, 0.98),
            "size": (800, 1000),
            "mode": "cover",
            "enhance": dict(contrast=1.10, color=1.12, brightness=1.02, sharp=True, autocontrast_cutoff=0.4),
        },
        {
            "src": os.path.join(RAW_DIR, "rumal.jpeg"),
            "dst": "perfumes-gifts/bandana-paisley-street-rumal.jpg",
            "crop": (0.23, 0.02, 0.78, 0.98),
            "size": (800, 1000),
            "mode": "cover",
            "enhance": dict(contrast=1.12, color=1.12, brightness=1.02, sharp=True, autocontrast_cutoff=0.4),
        },
    ]

    generated_paths = []
    for sp in specs:
        src = sp["src"]
        dst = os.path.join(ASSETS_DIR, sp["dst"])
        im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
        if "crop" in sp:
            im = crop_rel(im, sp["crop"])
        im = enhance_photo(im, **sp["enhance"])
        tw, th = sp["size"]
        if sp["mode"] == "contain_edge":
            pad = sample_edge_color(im)
            out = fit_aspect(im, tw, th, mode="contain", pad_color=pad)
        else:
            out = fit_aspect(im, tw, th, mode=sp["mode"])
        out.save(dst, format="JPEG", quality=88, optimize=True, progressive=True)
        generated_paths.append(dst)
        print(f"Processed -> {sp['dst']} ({out.size[0]}x{out.size[1]})")

    # Build verification contact sheet
    scratch = "/Users/yash/.gemini/antigravity/brain/b2226517-42e5-46aa-918b-8036c8ace85f/scratch"
    os.makedirs(scratch, exist_ok=True)
    cols = 6
    rows = math.ceil(len(generated_paths) / cols)
    cw, ch = 220, 275
    sheet = Image.new("RGB", (cols * cw, rows * ch), (18, 18, 24))
    draw = ImageDraw.Draw(sheet)
    for idx, p in enumerate(generated_paths):
        r, c = divmod(idx, cols)
        x0, y0 = c * cw + 10, r * ch + 8
        thumb = Image.open(p).convert("RGB")
        thumb.thumbnail((200, 235), Image.Resampling.LANCZOS)
        sheet.paste(thumb, (x0, y0))
        label = os.path.basename(p)[:28]
        draw.text((x0, y0 + 242), label, fill=(245, 185, 66))
    verify_path = os.path.join(scratch, "processed_assets_verify.jpg")
    sheet.save(verify_path, quality=85)
    print("Verification contact sheet:", verify_path)


if __name__ == "__main__":
    archive_raw_assets()
    process_all()
