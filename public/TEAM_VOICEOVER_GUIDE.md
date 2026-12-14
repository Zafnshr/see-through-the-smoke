# See Through the Smoke — Team English Voiceover & Merging Guide

**Runtime:** Exact 2:00 (`120.0 seconds`, 30 fps Kurzgesagt Vector Animation)  
**Target Audience:** General public, ages 12–65 (warm, upbeat, plain English — **zero medical jargon**)  
**Audio Bed:** Pre-mixed marimba, gentle pulse, and dry SFX at `-20 LUFS` in `exports/see-through-the-smoke-master-en.mp4`

---

## Recording Checklist (Fast & Clean)

1. Quiet room (bedroom/curtains closed cuts room echo).
2. Hold phone mic `15–20 cm` slightly off to the side of your mouth.
3. Speak warm, curious, and steady (~130–140 words per minute). Leave `0.5s` quiet buffer before/after each take.
4. Save combined team track as WAV/M4A/MP3 and run [`merge_voiceover.ps1`](../video-studio-v3/merge_voiceover.ps1):
   ```powershell
   cd "c:\Users\abdal\Downloads\smoking awareness\video-studio-v3"
   .\merge_voiceover.ps1 -VoiceFile "C:\path\to\team_voiceover.m4a"
   ```
   Output: `exports\see-through-the-smoke-FINAL-with-VO.mp4` (auto-ducks music under your human voices!).

---

## 7-Member Script Split (Synced to Vector Scenes)

### Take 1 · 0:00 – 0:15 (Opening Breath & 4 Disguises)
**Speaker:** John Farag Rashad Aziz Farag (`2520110031`)  
> **[0:01.0 – 0:13.8]**  
> "Every morning starts with clean, light air.  
> Yet tobacco today rarely looks dangerous anymore — it hides behind cigarettes, bubbling blue waterpipes, sweet fruit vapes, and cracked windows.  
> Let's look straight through the smoke."

---

### Take 2 · 0:15 – 0:32 (Cigarettes: Habit vs Burned Smoke)
**Speaker:** Omar Mostafa Ismail Radwan Aleraky (`2520110032`)  
> **[0:15.8 – 0:30.5]**  
> "With a regular cigarette, two totally different things happen inside one stick.  
> Nicotine creates the loop in your brain that keeps you reaching for the next light.  
> Meanwhile, burning dried tobacco leaf releases over seven thousand smoke chemicals that slowly injure delicate breathing tissue."

---

### Take 3 · 0:32 – 0:49 (Shisha: Water Cools, Charcoal Doesn't Filter)
**Speaker:** Abdelrahman Hani Zakaria Gomaa Elsayid (`2520110033`)  
> **[0:33.0 – 0:47.5]**  
> "People feel calm around shisha because smoke bubbles through bright blue water.  
> Here's the trick: water only cools the temperature so your throat doesn't sting. It never filters toxins.  
> Glowing charcoal still sends carbon monoxide straight into your blood, bumping oxygen right out of its seats."

---

### Take 4 · 0:49 – 1:06 (Vapes: Sweet Clouds vs Heated Mist)
**Speaker:** Montaha Mazhar Fayez Abdelwahab (`2520110035`)  
> **[0:50.0 – 1:04.5]**  
> "Now look at vapes. Because they do not burn paper leaf, they carry fewer tar byproducts than cigarettes.  
> Even so, a mango or mint cloud is never harmless water vapor. It is heated liquid turned into ultra-fine chemical droplets and nicotine — designed to hook young lungs without irritation."

---

### Take 5 · 1:06 – 1:24 (Home Air: Why Open Windows Fail)
**Speaker:** Youssef Waleed Elsaeed Attia Ibrahim (`2520110036`)  
> **[1:07.0 – 1:22.5]**  
> "At home, cracking a balcony window or sitting near a fan feels considerate — and safe.  
> Yet indoor airflow pulls fine smoke particles right back across sofas, curtains, and kids' toys.  
> No half-measure clears it completely. Only one hundred percent smoke-free indoor rooms truly protect children and expecting mothers."

---

### Take 6 · 1:24 – 1:46 (The Animated Recovery Clock)
**Speaker:** Ali Mohamed Idris Mohamed Abdelkarim (`2520110037`)  
> **[1:25.0 – 1:44.5]**  
> "And here is the best news: the body is always ready to heal.  
> Twenty minutes after stopping, heart rate and blood pressure settle down.  
> Within forty-eight hours, smell and taste brighten back up.  
> Two weeks in, everyday steps feel lighter — and at one smoke-free year, long-term heart strain drops by half."

---

### Take 7 · 1:46 – 2:00 (Egypt Youth & Finale)
**Speaker:** Arwa Magdy Fikry Abdelsameaa Shatla (`2520110038`)  
> **[1:46.8 – 1:58.5]**  
> "In national school surveys in Egypt, 13.6 percent of students aged thirteen to fifteen had already tried tobacco.  
> Honest facts reach people faster when all of us share them clearly.  
> Choose clean breath every day — from Ain Shams National University."
