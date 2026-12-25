# Pakistani Truck Art — Cinematic Wedding Invitation
## An Awwwards-Quality Interactive Cinematic Wedding Film & Remotion MP4 Composition

A mobile-first Pakistani wedding invitation template inspired by authentic Pakistani truck art, traditional wedding celebrations, cinematic storytelling, interactive animations, and advanced scroll-controlled motion graphics.

---

## 🎨 Visual Identity & Creative Direction

- **The Main Character — The Pakistani Wedding Truck:** Richly decorated traditional Bedford-style Pakistani truck featuring intricate hand-painted floral panels, ornamental crown (*taj*), decorative mirrors (*chamkis*), swinging tassels (*jhumkas*), rotating multi-colored wheels, and authentic bumper slogans (*"دیکھ مگر پیار سے"*, *"سدا خوش رہو"*).
- **Cultural Authenticity:** Authentic Urdu typography (*Gulzar*, *Noto Nastaliq Urdu*), royal Mughal calligraphy, vibrant *chamak patti* reflective patterns, marigold (*gendha*) garlands, peacocks (*mor*), and paisley (*kalka*) motifs.
- **Festive Color Palette:** Deep emerald green, turquoise & teal, royal blue, mustard yellow, bright magenta, deep red, festive orange, metallic gold, and warm ivory.
- **Sound Design:** Traditional upbeat Punjabi instrumental symphony (Dhol, Tumbi, Chimta, Shehnai, Flute, and Tabla) with synchronized interactive Dhol hits and full mute/unmute control.

---

## 🎬 The 9 Cinematic Sequences

1. **Scene 01 — The Magical Invitation Opening:** Royal emerald and gold Mughal envelope with wax seal medallion. "Swipe Up or Tap to Open" unlocks the celebration and reveals couple names with Urdu calligraphy.
2. **Scene 02 — The Journey Begins:** The decorated Pakistani truck enters the cinematic landscape of fields and Lahore architecture. *"Every great love story deserves an unforgettable celebration."*
3. **Scene 03 — Dholki Celebration:** Evening celebration with hanging lanterns, festive lights, and warm percussion. Reveals Dholki Date, Time, and Venue.
4. **Scene 04 — Mayun Celebration:** Golden-yellow marigold world with traditional brass ornaments and *sarson* fields. Reveals Mayun Date, Time, and Venue.
5. **Scene 05 — Mehndi Celebration:** Vibrant kaleidoscopic celebration with colorful umbrellas, festive canopies, and kinetic typography. Reveals Mehndi Date, Time, and Venue.
6. **Scene 06 — The Royal Barat Entrance:** Grand Mughal-inspired palace arches, golden chandeliers, and royal entrance. Reveals Barat Date, Time, and Venue.
7. **Scene 07 — Interactive Dhol Experience:** Prominent illustrated Pakistani Dhol drum. "Tap the Dhol Three Times" triggers progressive drumhead vibration, authentic acoustic hits, and an explosion of colorful confetti & flower petals revealing the sacred wedding day. (Includes accessible instant-reveal bypass).
8. **Scene 08 — Live Wedding Countdown:** Stamped metal Pakistani truck license plate (*"SHADI-26"*) with mechanical rolling 3D flip counters calculating Days, Hours, Minutes, and Seconds until the wedding.
9. **Scene 09 — The Grand Finale:** Pull-back celebration with illuminated fireworks, falling rose petals, complete wedding details, full RSVP contacts, and a smooth "Replay Wedding Film" button.

---

## 🛠️ Technology Stack

- **React 19 & TypeScript:** Ultra-fast, modular, component-driven architecture.
- **Vite 8 & Tailwind CSS v4:** Lightning-fast HMR and utility styling.
- **GSAP & ScrollTrigger:** Pinned 9:16 full-screen mobile-first viewport with smooth bidirectional scroll-scrubbing.
- **Remotion 4:** Frame-accurate independent 1080×1920 30FPS H.264 MP4 video rendering with embedded instrumental audio.
- **Web Audio API & Synthetic Audio Engine:** Zero-latency acoustic Dhol percussion and continuous Punjabi wedding symphony.
- **Canvas Confetti:** Dynamic celebratory particles, flower petals, and light bursts.

---

## ⚙️ Centralized Reusable Template Configuration

All couple names, event dates, venues, Urdu/English messages, colors, and media paths are managed in one centralized configuration file:

📁 **`src/config/weddingConfig.ts`**

### Customizing Couple Information
```typescript
couple: {
  brideNameEn: "Zainab",
  brideNameUrdu: "زینب",
  groomNameEn: "Hamza",
  groomNameUrdu: "حمزہ",
  hashtag: "#ZainabKiBaratWithHamza",
  parentsBride: "Mr. & Mrs. Tariq Mahmood",
  parentsGroom: "Mr. & Mrs. Farooq Ahmed",
}
```

### Customizing Event Dates, Venues & Times
```typescript
events: {
  dholki: {
    titleEn: "DHOLKI NIGHT",
    titleUrdu: "ڈھولکی کی رات",
    dateEn: "Monday, Dec 14, 2026",
    timeEn: "8:00 PM Onwards",
    venueEn: "Tariq Residence, 42-B Model Town, Lahore",
    // ...
  },
  // mayun, mehndi, barat...
}
```

### Customizing Countdown Target
```typescript
weddingDay: {
  countdownTarget: "2026-12-18T19:30:00+05:00", // ISO 8601 target
  numberPlateText: "SHADI-26",
  numberPlateCity: "LAHORE",
}
```

### Customizing RSVP Details
```typescript
rsvp: {
  deadlineEn: "Please RSVP by December 01, 2026",
  contactPersons: ["Tariq Mahmood: +92 300 1234567"],
  email: "celebration@hamzawedszainab.com",
}
```

---

## 🚀 Running the Project

### 1. Start the Interactive Web Experience
```bash
npm run dev
```
To test on a mobile phone over local Wi-Fi, run:
```bash
npm run dev -- --host
```
Open the provided network URL (e.g., `http://192.168.x.x:5173`) on Safari or Chrome on your phone.

### 2. Build for Web Production
```bash
npm run build
```

### 3. Render Independent 1080×1920 MP4 Video
```bash
npm run render
```
The rendered video will be saved to:
📁 `out/wedding_invitation.mp4`

### 4. Preview Video Composition in Remotion Player
```bash
npm run preview-video
```

---

## 📁 Project Structure

```
e:\Truck Art\
├── public\
│   ├── audio\
│   │   ├── punjabi_wedding_instrumental.wav  # Full 45s Punjabi wedding symphony
│   │   └── dhol_hit.wav                      # Deep acoustic Dhol hit SFX
│   └── videos\                               # 11 Google Flow cinematic clips
├── src\
│   ├── components\
│   │   ├── common\
│   │   │   ├── AudioController.tsx           # Persistent audio player & mute toggle
│   │   │   └── TruckArtCharacter.tsx         # Detailed Pakistani truck SVG character
│   │   ├── film\
│   │   │   └── CinematicFilm.tsx             # GSAP ScrollTrigger pinned timeline
│   │   └── scenes\
│   │       ├── InvitationOpening.tsx         # Scene 1: Mughal envelope & doors
│   │       ├── JourneyScene.tsx              # Scene 2: The Journey Begins
│   │       ├── EventScene.tsx                # Scenes 3-6: Dholki, Mayun, Mehndi, Barat
│   │       ├── DholInteractive.tsx           # Scene 7: 3-tap interactive Dhol drum
│   │       ├── TruckNumberPlate.tsx          # Scene 8: Mechanical live countdown plate
│   │       └── GrandFinaleScene.tsx          # Scene 9: Fireworks, full RSVP & replay
│   ├── config\
│   │   └── weddingConfig.ts                  # Centralized configuration
│   ├── remotion\
│   │   ├── Root.tsx                          # Remotion composition declaration
│   │   ├── WeddingVideo.tsx                  # 9-scene 1080x1920 video composition
│   │   └── index.ts                          # Remotion registration entry
│   ├── App.tsx
│   ├── index.css                             # Tailwind v4, truck art chamak & fonts
│   └── main.tsx
├── out\                                      # Rendered MP4 video and preview frames
├── package.json
└── vite.config.ts
```
