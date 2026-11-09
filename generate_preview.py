import os
from PIL import Image, ImageDraw, ImageFont
import arabic_reshaper
from bidi.algorithm import get_display

def fa(text):
    reshaped = arabic_reshaper.reshape(text)
    return get_display(reshaped)

def create_preview():
    os.makedirs('frontend/public', exist_ok=True)
    width, height = 1200, 630
    
    # Background: clean modern emerald gradient/pattern
    img = Image.new('RGB', (width, height), color='#f0fdf4')
    draw = ImageDraw.Draw(img)
    
    # Draw soft grid pattern like landing page
    for x in range(0, width, 40):
        draw.line([(x, 0), (x, height)], fill='#dcfce7', width=1)
    for y in range(0, height, 40):
        draw.line([(0, y), (width, y)], fill='#dcfce7', width=1)
        
    # Top dynamic island badge
    draw.rounded_rectangle([(350, 40), (850, 95)], radius=28, fill='#ffffff', outline='#a7f3d0', width=2)
    
    # Fonts
    font_path = "C:\\Windows\\Fonts\\tahoma.ttf"
    if not os.path.exists(font_path):
        font_path = "C:\\Windows\\Fonts\\arial.ttf"
        
    font_sm = ImageFont.truetype(font_path, 22)
    font_md = ImageFont.truetype(font_path, 34)
    font_lg = ImageFont.truetype(font_path, 54)
    font_xl = ImageFont.truetype(font_path, 72)
    
    # Island text: بیول | Biowl
    island_txt = fa("بیول | Biowl  •  سامانه آزمون‌های آنلاین")
    draw.text((600, 67), island_txt, fill='#059669', font=font_sm, anchor='mm')
    
    # Hero Title line 1: تیم المپیاد زیست‌شناسی
    title_1 = fa("تیم المپیاد زیست‌شناسی")
    draw.text((600, 210), title_1, fill='#111827', font=font_lg, anchor='mm')
    
    # Hero Title line 2: بیول | Biowl
    title_2 = "بیول | Biowl"
    draw.text((600, 290), fa(title_2), fill='#059669', font=font_xl, anchor='mm')
    
    # Subtitle: پرورش استعدادهای برتر زیست‌شناسی برای المپیادهای کشوری و جهانی
    sub = fa("پرورش استعدادهای برتر زیست‌شناسی برای المپیادهای کشوری و جهانی")
    draw.text((600, 385), sub, fill='#4b5563', font=font_md, anchor='mm')
    
    # CTA Buttons
    draw.rounded_rectangle([(380, 455), (560, 520)], radius=25, fill='#059669')
    draw.text((470, 487), fa("ورود به آزمون"), fill='#ffffff', font=font_sm, anchor='mm')
    
    draw.rounded_rectangle([(640, 455), (820, 520)], radius=25, fill='#ffffff', outline='#059669', width=2)
    draw.text((730, 487), fa("ثبت‌نام داوطلب"), fill='#059669', font=font_sm, anchor='mm')
    
    # Save output
    target = 'frontend/public/preview.png'
    img.save(target, format='PNG', optimize=True)
    print("Saved preview to", target, "size:", os.path.getsize(target))

if __name__ == '__main__':
    create_preview()
