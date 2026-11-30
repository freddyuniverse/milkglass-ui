# 3D icon prompt template (Airbnb-2025 skeuomorphic miniature)

"A single miniature 3D icon: {SUBJECT — object + 1–2 companion props, with specific real materials and muted colours}. Style: Airbnb 2025 skeuomorphic 3D icon — compact chunky realistic-but-simplified tabletop miniature with softly rounded edges, consistent three-quarter isometric top-down camera (about 35 degrees elevation, rotated 30 degrees), soft diffuse studio lighting from the upper left, gentle soft contact shadow directly beneath, slightly glossy clay and real-material textures, natural slightly desaturated palette, subtle ambient occlusion, high detail, crisp edges. Centered, object fills about 62% of the frame, on a pure flat white seamless background. No text, no letters, no logos, no frame, no border."

Aspect 1:1 → 1024². Post: `python3 scripts/cutout.py [names…]` (rembg isnet-general-use mask, 1px erode + 0.7px feather, white-decontaminated edges, contact shadow preserved as indigo alpha, object framed at 78%). Outputs `site/public/icons3d/{1024,512}/{name}.{png,webp}`.

Rejected & regenerated (see icons/rejected/): ui_mail (read as a wallet), ui_settings (front-on, flat), finance_growth (over-saturated green, cartoony), fashion_cap (busy red paisley), fashion_skateboard ×2 (trucks mounted on top of deck), replaced with fashion_jacket.
