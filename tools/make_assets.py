#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif (PIL), reflecting the
silver-blue project-board UI. Run: python3 tools/make_assets.py"""
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
FD = "/usr/share/fonts/truetype/dejavu/"
def font(size, bold=False):
    return ImageFont.truetype(FD + ("DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf"), size)

BG = (11, 18, 32); PANEL = (19, 34, 56); CARD = (27, 45, 72)
INK = (234, 242, 251); MUTED = (147, 169, 196); SKY = (125, 211, 252)
SILVER = (203, 213, 225); AMBER = (251, 191, 36); ROSE = (251, 113, 133)

STAGES = ["DISCOVERY", "PROPOSAL", "NEGOTIATION", "DELIVERY", "CLOSED"]
CARDS = {0: [("P-105", "Clinic Pilot", 80, SKY)],
         1: [("P-103", "Hotel Refresh", 85, SKY)],
         2: [("P-102", "Bank Onboarding", 58, AMBER), ("P-107", "Claims Portal", 47, ROSE)],
         3: [("P-106", "E-commerce", 91, SKY), ("P-101", "Retail Rollout", 88, SKY),
             ("P-104", "Logistics", 57, AMBER)],
         4: [("P-108", "University CRM", 100, SILVER)]}

def frame(progress=1.0):
    img = Image.new("RGB", (1280, 720), BG)
    d = ImageDraw.Draw(img)
    d.ellipse([880, -260, 1420, 240], fill=(24, 52, 88))
    d.text((48, 34), "ARA 1285 · COMMERCIAL PROJECTS BOARD", font=font(15, True), fill=SKY)
    d.text((48, 60), "Commercial Project Manager", font=font(42, True), fill=INK)
    for b, label in zip(("EN", "PT", "ES"), ("EN", "PT", "ES")):
        x = 1080 + ("EN", "PT", "ES").index(b) * 58
        d.rounded_rectangle([x, 44, x + 50, 80], 18,
                            fill=SILVER if b == "EN" else PANEL)
        d.text((x + 13, 53), label, font=font(15, True),
               fill=(11, 18, 32) if b == "EN" else MUTED)
    kpis = [("WEIGHTED FORECAST", "1,189,250", SKY), ("AVERAGE HEALTH", "75.7/100", INK),
            ("BUDGET USED", "69.1%", INK), ("TASKS DONE", "62.4%", INK)]
    for i, (label, value, color) in enumerate(kpis):
        x = 48 + i * 302
        d.rounded_rectangle([x, 128, x + 282, 224], 20, fill=PANEL, outline=(56, 84, 120), width=2)
        d.text((x + 20, 146), label, font=font(13, True), fill=MUTED)
        d.text((x + 20, 172), value, font=font(34, True), fill=color)
    for i, stage in enumerate(STAGES):
        x = 48 + i * 242
        d.rounded_rectangle([x, 252, x + 226, 676], 20, fill=(13, 25, 43),
                            outline=(42, 66, 96), width=2)
        d.text((x + 16, 270), stage, font=font(14, True), fill=SKY)
        for j, (pid, name, health, color) in enumerate(CARDS[i]):
            y = 306 + j * 122
            d.rounded_rectangle([x + 12, y, x + 214, y + 108], 16, fill=CARD)
            d.rectangle([x + 12, y, x + 17, y + 108], fill=color)
            d.text((x + 28, y + 12), pid, font=font(12, True), fill=SKY)
            d.text((x + 28, y + 32), name, font=font(16, True), fill=INK)
            d.text((x + 28, y + 62), str(health), font=font(24, True), fill=INK)
            d.rounded_rectangle([x + 84, y + 74, x + 196, y + 84], 5, fill=(38, 58, 86))
            w = int(112 * health / 100 * progress)
            if w > 4:
                d.rounded_rectangle([x + 84, y + 74, x + 84 + w, y + 84], 5, fill=color)
    return img

def main():
    frame(1.0).save(os.path.join(ROOT, "assets/print.png"))
    frames = [frame((i + 1) / 14) for i in range(14)] + [frame(1.0)] * 6
    frames[0].save(os.path.join(ROOT, "assets/demo.gif"), save_all=True,
                   append_images=frames[1:], duration=110, loop=0)
    print("wrote assets/print.png and assets/demo.gif")

if __name__ == "__main__":
    main()
