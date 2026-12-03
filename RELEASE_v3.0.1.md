# SlideMang v3.0.1 ✨

> **Tag:** `v3.0.1` · **Release title:** `SlideMang v3.0.1 — Titlebar styles & fonts`

แต่ง Titlebar ได้อิสระขึ้นมาก: รูปแบบแถบใหม่ ปรับมุม เส้นสี และเลือกฟอนต์ในเครื่องได้ พร้อมปรับให้หาหน้าต่างแสดงผลเจอง่ายขึ้น
Much more freedom for the Titlebar: a new bar style, corners, accent lines and fonts from your own PC — plus display windows that are easier to find.

📖 คู่มือเต็ม / Full guide: [README (English)](https://github.com/KaLaMangVT/SlideMang/blob/HEAD/README.md) · [README (ไทย)](https://github.com/KaLaMangVT/SlideMang/blob/HEAD/README.th.md)

---

## 📥 ดาวน์โหลด / Download

โหลดไฟล์ใดไฟล์หนึ่งจาก **Assets** ด้านล่าง ข้างในเป็นโปรแกรมที่แพ็กไว้พร้อมใช้งาน ไม่ต้องติดตั้ง
Download **one** of the files under **Assets** below. It contains the packaged program, ready to use, no install needed.

| ไฟล์ / File | คำอธิบาย / Description |
|---|---|
| **`SlideMang-v3.0.1.7z`** | ไฟล์เล็กกว่า แตกด้วย [7-Zip](https://www.7-zip.org/) / Smaller, extract with [7-Zip](https://www.7-zip.org/) |
| **`SlideMang-v3.0.1.zip`** | แตกได้ด้วย Windows ทันที / Extracts with Windows itself (right-click → Extract All) |

> ไม่ต้องโหลด **Source code (zip / tar.gz)** ที่ GitHub ใส่มาให้อัตโนมัติ ไฟล์นั้นเป็นโค้ดสำหรับนักพัฒนา ไม่ใช่ตัวโปรแกรม
> You don't need **Source code (zip / tar.gz)** — GitHub adds it automatically; it is for developers, not the program.

### 🛒 Microsoft Store
SlideMang มีให้ซื้อบน [Microsoft Store](https://apps.microsoft.com/detail/9P69XQJHXS6S) ด้วย เป็นโปรแกรมเดียวกับตัว Portable ที่แจกฟรีทุกอย่าง การซื้อคือการสนับสนุนผู้พัฒนา และได้อัปเดตอัตโนมัติผ่าน Store
SlideMang is also on the [Microsoft Store](https://apps.microsoft.com/detail/9P69XQJHXS6S). It is the same program as the free portable version; buying it there supports development and brings automatic updates.

> ตัว Store เก็บข้อมูลไว้ที่ `Documents\SlideMang` (ตัว Portable เก็บข้าง `SlideMang.exe` เหมือนเดิม) ถ้าจะย้ายจากตัว Portable ให้ก๊อปโฟลเดอร์ `data` และ `media` ไปไว้ที่นั่น
> The Store edition keeps its data in `Documents\SlideMang` (the portable one still keeps it next to `SlideMang.exe`). To move over, copy your `data` and `media` folders there.

---

## 🇹🇭 มีอะไรใหม่

### 🎨 Titlebar แต่งได้ละเอียดขึ้น
ตัวเลือกทั้งหมดอยู่ใน Controller (แผง Title Bar Control) และบันทึกแยกในแต่ละ Titlebar Preset ได้ที่ Setup Media
- **โทนสี 36 แบบ** (เพิ่ม 6 แบบใหม่: 31–36) ทุกโทนใช้ได้กับทุกรูปแบบแถบ
- **รูปแบบแถบ**
  - **แบบ 1** — หัวเรื่องอยู่ข้างข้อความ (แบบเดิม)
  - **แบบ 2** — ป้ายเล็กอยู่ด้านบน กล่องข้อความอยู่ด้านล่าง เหมาะกับคำถาม/หัวข้อที่ข้อความยาวหลายบรรทัด
- **ตำแหน่งป้าย** (แบบ 2): ชิดซ้าย / กึ่งกลาง / ชิดขวา
- **มุม**: ตามดีไซน์ / เหลี่ยม / โค้ง / แคปซูล
- **เส้นสี** (ดีไซน์ที่มีเส้น: 1, 2, 3, 4, 11, 22, 25, 27)
  - แบบ 1: เปิด / ปิด
  - แบบ 2: ด้านซ้าย / ด้านขวา / ทั้งสองข้าง / ไม่มีเส้น

### 🔤 เลือกฟอนต์จากเครื่องได้
- เลือกฟอนต์ที่ติดตั้งในเครื่องได้ทั้งใน Controller และแยกตามแต่ละ Titlebar Preset (ค่าเริ่มต้น = ฟอนต์ของดีไซน์)
- รายชื่อฟอนต์มาจากเครื่องที่รัน SlideMang รวมฟอนต์ที่ติดตั้งเฉพาะผู้ใช้ Controller บนมือถือก็เห็นรายชื่อเดียวกัน
- **ได้ค่าตั้งมาจากคนอื่น แล้วเครื่องนี้ไม่มีฟอนต์นั้น?** Preset นั้นจะกลับไปใช้ฟอนต์ของดีไซน์และบันทึกค่าใหม่ให้อัตโนมัติ พร้อมแจ้งเตือนใน Controller / Setup Media
- ข้อความภาษาไทยควรเลือกฟอนต์ที่มีอักษรไทย

### 🪟 หาหน้าต่างแสดงผลเจอง่ายขึ้น
- เปิดหน้าต่าง OBS Titlebar / Slides / Background จาก Launcher แล้วจะ **อยู่ในโหมด Layout ทันที** (มีกรอบเส้นประ แถบลาก และมุมปรับขนาด) จะได้เห็นว่าหน้าต่างอยู่ตรงไหน แม้ยังไม่มีภาพ กด Layout อีกครั้งเพื่อปิดเมื่อจัดเสร็จ
- หน้าต่างที่โปรแกรมเปิดคืนเองตอนเริ่ม จะไม่เข้าโหมด Layout เพื่อไม่ให้กรอบไปโผล่บนสตรีม

### 📜 สัญญาอนุญาตใหม่
- ตั้งแต่ v3.0.1 SlideMang ใช้ **MIT License + Commons Clause**: ใช้ฟรี แก้ไข และแจกต่อได้ทุกจุดประสงค์ รวมถึงใช้ในสตรีมที่มีรายได้ **แต่ห้ามนำไปขาย** หรือขายสิ่งที่มูลค่าส่วนใหญ่มาจาก SlideMang
- ชื่อ "SlideMang" และโลโก้ไม่รวมอยู่ในสัญญา เวอร์ชันที่นำไปดัดแปลงต้องใช้ชื่อและไอคอนอื่น
- เวอร์ชันจนถึง v3.0.0 ยังเป็น GPL-3.0 ตามเดิม

---

## 🇬🇧 What's New

### 🎨 A much more flexible Titlebar
Every option is in the Controller (Title Bar Control panel) and can be saved per Titlebar Preset in Setup Media.
- **36 color designs** (6 new: 31–36). Every color works with every bar style.
- **Bar style**
  - **Type 1** — header beside the text (as before)
  - **Type 2** — small label on top, text box below; great for questions or long, multi-line topics
- **Label position** (Type 2): left / center / right
- **Corners**: design / square / rounded / pill
- **Accent line** (designs that have one: 1, 2, 3, 4, 11, 22, 25, 27)
  - Type 1: on / off
  - Type 2: left / right / both / none

### 🔤 Fonts from your PC
- Pick any installed font in the Controller, or a different one for each Titlebar Preset (default = the design's own font).
- The list comes from the PC that runs SlideMang, including fonts installed for your user only; Controllers on a phone see the same list.
- **Got settings from someone else and this PC lacks their font?** That preset falls back to the design font and the change is saved automatically, with a notice in the Controller / Setup Media.
- For Thai text, pick a font that includes Thai letters.

### 🪟 Display windows are easier to find
- Opening OBS Titlebar / Slides / Background from the Launcher now **starts in Layout mode** (dashed frame, drag bar and resize grip), so you can see where the window is even before anything is shown. Click Layout again to turn it off when you're done.
- Windows the app reopens by itself at startup stay clean, so no frame shows up on stream.

### 📜 New license
- From v3.0.1, SlideMang uses the **MIT License with the Commons Clause**: free to use, modify and share for any purpose, including monetized streams, **but not to sell** it or a product whose value comes mainly from it.
- The "SlideMang" name and logo are not part of the license; modified versions must use a different name and icon.
- Versions up to and including v3.0.0 remain under GPL-3.0.

---

## ⬆️ อัปเกรดจาก v3.0.0 / Upgrading from v3.0.0

**ไทย**
- แตกไฟล์ใหม่ทับโฟลเดอร์เดิมได้เลย โฟลเดอร์ `data` และ `media` ยังอยู่ครบ (แนะนำให้สำรองไว้ก่อน)
- การตั้งค่าและ Titlebar Preset เดิมใช้ต่อได้ทันที ค่าใหม่ทั้งหมดเริ่มต้นที่แบบเดิม (แบบ 1, มุมตามดีไซน์, เส้นสีเปิด, ฟอนต์ของดีไซน์)

**English**
- Extract the new files over your old folder; your `data` and `media` folders are kept (back them up first to be safe).
- Your settings and Titlebar Presets keep working; every new option starts at the old look (Type 1, design corners, accent line on, design font).

---

## 💖 Support

ถ้าชอบ ฝากกดติดตามและสนับสนุนกันด้วยนะ / If you like it, consider supporting:
▶️ [YouTube](https://www.youtube.com/@KaLaMangVT) · ☕ [SocialBuzz](https://sociabuzz.com/kalamangvt/donate) · 💳 [Ko-fi](https://ko-fi.com/kalamangvt) · 🧧 [EasyDonate](https://ezdn.app/kalamangvt) · 🛒 [Microsoft Store](https://apps.microsoft.com/detail/9P69XQJHXS6S)

**Full Changelog:** https://github.com/KaLaMangVT/SlideMang/compare/v3.0.0...v3.0.1
