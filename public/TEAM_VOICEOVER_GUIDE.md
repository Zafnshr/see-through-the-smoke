# See Through the Smoke — Team English Voiceover & Dubbing Guide

**Runtime:** Exact 2:00 (`120.0 seconds`, 30 fps)  
**Target Audience:** General public, ages 12–65 (plain, warm, conversational English — **no medical jargon**)  
**Master Music & SFX Bed:** Already baked cleanly at `-20 LUFS` into `exports/see-through-the-smoke-master-en.mp4`

---

## Recording Rules (5 Minutes for Clean Studio Quality)

1. Record in a quiet room (curtains closed or wardrobe nearby cuts echo).
2. Hold phone mic `15–20 cm` off to the side of your mouth (prevents harsh "p" and "b" pops).
3. Speak warm, calm, and unhurried — about **130–135 words per minute**. Leave `0.5s` silence before and after each take.
4. Keep visual words (`20 minutes`, `48 hours`, `13.6%`) matching what appears on screen.
5. Export your combined audio take (WAV, M4A, or MP3) and run [`merge_voiceover.ps1`](../video-studio-v2/merge_voiceover.ps1):
   ```powershell
   cd "c:\Users\abdal\Downloads\smoking awareness\video-studio-v2"
   .\merge_voiceover.ps1 -VoiceFile "C:\path\to\team_voiceover.m4a"
   ```
   The script normalizes your voice to `-16 LUFS`, automatically ducks the music bed during speech, and exports `exports\see-through-the-smoke-FINAL-with-VO.mp4`.

---

## 7-Member Script Split (Exact Cue Sheet)

### Take 1 · 0:00 – 0:12 (Opening Breath)
**Speaker:** John Farag Rashad Aziz Farag (`2520110031`)  
> **[0:01.0 – 0:10.5]**  
> "Notice how quiet morning air feels.  
> Yet most tobacco products today do not look dangerous at all — they hide behind sweet fruit smells, bubbling blue water, and cracked windows.  
> Let's look straight through the smoke."

---

### Take 2 · 0:12 – 0:28 (Disguise I: Cigarettes)
**Speaker:** Omar Mostafa Ismail Radwan Aleraky (`2520110032`)  
> **[0:12.8 – 0:26.5]**  
> "With regular cigarettes, people often mix up two very different things.  
> Nicotine is what keeps someone coming back and craving the next stick.  
> But the real harm to the lungs and heart comes from burning dried leaf — releasing over seven thousand smoke chemicals with every light."

---

### Take 3 · 0:28 – 0:44 (Disguise II: Shisha / Waterpipe)
**Speaker:** Abdelrahman Hani Zakaria Gomaa Elsayid (`2520110033`)  
> **[0:29.0 – 0:42.8]**  
> "Many people feel calm around shisha because the smoke bubbles through cool blue water.  
> That water only lowers the heat so it feels softer on your throat. It is never a filter.  
> Glowing charcoal still pumps carbon monoxide straight through that stem — silently taking oxygen's place in your blood."

---

### Take 4 · 0:44 – 1:02 (Disguise III: Vapes & E-Cigarettes)
**Speaker:** Montaha Mazhar Fayez Abdelwahab (`2520110035`)  
> **[0:45.0 – 1:00.5]**  
> "Now look at vapes and e-cigarettes. Because they do not burn paper, they release far fewer burnt toxins than traditional cigarettes.  
> Still, they are not harmless water vapor. That mango or mint cloud is heated liquid turned into ultra-fine chemical droplets mixed with nicotine — designed to hook young lungs early."

---

### Take 5 · 1:02 – 1:20 (Disguise IV: The Open Window)
**Speaker:** Youssef Waleed Elsaeed Attia Ibrahim (`2520110036`)  
> **[1:03.0 – 1:18.5]**  
> "At home, cracking a window or stepping onto an open balcony feels polite — and safe.  
> Yet indoor smoke drifts across rooms and settles onto clothes, couches, and baby blankets long after the ash cools.  
> No fan clears all of it away. Only completely smoke-free indoor air protects children and expecting mothers."

---

### Take 6 · 1:20 – 1:46 (The Recovery Turn)
**Speaker:** Ali Mohamed Idris Mohamed Abdelkarim (`2520110037`)  
> **[1:21.5 – 1:44.5]**  
> "Here is the hopeful part: the body is always waiting to heal.  
> Just twenty minutes after stopping, heart rate and blood pressure begin to settle.  
> Within forty-eight hours, taste and smell wake back up.  
> Two weeks in, everyday walking feels lighter — and within one smoke-free year, long-term heart strain drops down by half."

---

### Take 7 · 1:46 – 2:00 (Youth Reach & Closing)
**Speaker:** Arwa Magdy Fikry Abdelsameaa Shatla (`2520110038`)  
> **[1:46.8 – 1:58.2]**  
> "In national youth surveys in Egypt, more than one in eight school students aged thirteen to fifteen reported already trying tobacco.  
> Honest facts travel faster than marketing — when families share them openly.  
> Choose clean breath, every morning. Thank you from Ain Shams National University."
