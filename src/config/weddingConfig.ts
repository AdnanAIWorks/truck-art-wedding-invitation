/**
 * =======================================================================
 * PAKISTANI TRUCK ART — CINEMATIC WEDDING INVITATION
 * Centralized Reusable Template Configuration
 * =======================================================================
 * 
 * Edit this file to customize bride and groom names, event dates,
 * times, venues, Urdu & English messages, RSVP info, colors, and media paths.
 * All animations, timelines, and Remotion video exports consume this config.
 */

export interface EventDetail {
  titleEn: string;
  titleUrdu: string;
  dateEn: string;
  dateUrdu: string;
  timeEn: string;
  venueEn: string;
  venueUrdu: string;
  descriptionEn: string;
  descriptionUrdu: string;
  accentColor: string;
  themeTag: string;
  videoPath: string;
}

export interface WeddingConfig {
  couple: {
    brideNameEn: string;
    brideNameUrdu: string;
    groomNameEn: string;
    groomNameUrdu: string;
    hashtag: string;
    parentsBride: string;
    parentsGroom: string;
  };
  weddingDay: {
    dateEn: string;
    dateUrdu: string;
    timeEn: string;
    venueEn: string;
    cityEn: string;
    cityUrdu: string;
    countdownTarget: string; // ISO 8601 string for countdown
    numberPlateText: string;
    numberPlateCity: string;
  };
  events: {
    dholki: EventDetail;
    mayun: EventDetail;
    mehndi: EventDetail;
    barat: EventDetail;
  };
  rsvp: {
    deadlineEn: string;
    deadlineUrdu: string;
    contactPersons: string[];
    phone: string;
    email: string;
    noteEn: string;
    noteUrdu: string;
  };
  messages: {
    welcomeUrdu: string;
    bismillahUrdu: string;
    celebrationOfLoveEn: string;
    celebrationOfLoveUrdu: string;
    journeyIntroEn: string;
    journeyIntroUrdu: string;
    dholPromptEn: string;
    dholPromptUrdu: string;
    dholRevealTitleEn: string;
    countdownTitleEn: string;
    countdownTitleUrdu: string;
    finaleInvitationEn: string;
    finaleInvitationUrdu: string;
    closingBlessingEn: string;
    closingBlessingUrdu: string;
    truckSlogans: Array<{ urdu: string; roman: string; meaning: string }>;
  };
  media: {
    soundtrackPath: string;
    soundtrackName: string;
    dholHitSfxPath: string;
    videoScenes: {
      scene01Opening: string;
      scene02Journey: string;
      scene02Lahore: string;
      scene03Dholki: string;
      scene04Sarson: string;
      scene04Mayun: string;
      scene05Mehndi: string;
      scene06Barat: string;
      scene07Dhol: string;
      scene08Countdown: string;
      scene09Finale: string;
    };
  };
  theme: {
    colors: {
      emeraldDeep: string;
      tealVibrant: string;
      royalBlue: string;
      mustardGold: string;
      brightMagenta: string;
      deepRed: string;
      orangeFestive: string;
      goldMetallic: string;
      warmIvory: string;
    };
    fps: number;
    remotionDurationInFrames: number;
  };
}

export const weddingConfig: WeddingConfig = {
  couple: {
    brideNameEn: "Zainab",
    brideNameUrdu: "زینب",
    groomNameEn: "Hamza",
    groomNameUrdu: "حمزہ",
    hashtag: "#ZainabKiBaratWithHamza",
    parentsBride: "Mr. & Mrs. Tariq Mahmood",
    parentsGroom: "Mr. & Mrs. Farooq Ahmed",
  },

  weddingDay: {
    dateEn: "Friday, December 18, 2026",
    dateUrdu: "جمعۃ المبارک، ۱۸ دسمبر ۲۰۲۶",
    timeEn: "7:30 PM Onwards",
    venueEn: "The Mughal Grand Banquets, Gulberg III",
    cityEn: "Lahore, Pakistan",
    cityUrdu: "لاہور، پاکستان",
    countdownTarget: "2026-12-18T19:30:00+05:00",
    numberPlateText: "SHADI-26",
    numberPlateCity: "LAHORE",
  },

  events: {
    dholki: {
      titleEn: "DHOLKI NIGHT",
      titleUrdu: "ڈھولکی کی رات",
      dateEn: "Monday, Dec 14, 2026",
      dateUrdu: "پیر، ۱۴ دسمبر ۲۰۲۶",
      timeEn: "8:00 PM Onwards",
      venueEn: "Tariq Residence, 42-B Model Town, Lahore",
      venueUrdu: "طارق ریزیڈنس، ماڈل ٹاؤن، لاہور",
      descriptionEn: "Songs of joy, traditional rhythms, and warm laughter under the lanterns.",
      descriptionUrdu: "روایتی ٹپے، ڈھولک کی تھاپ اور خوشیوں بھرے گیت",
      accentColor: "#F4B41A",
      themeTag: "Festive Percussion & Lights",
      videoPath: "/videos/scene03_dholki.mp4",
    },
    mayun: {
      titleEn: "MAYUN CELEBRATION",
      titleUrdu: "رسمِ مایوں",
      dateEn: "Wednesday, Dec 16, 2026",
      dateUrdu: "بدھ، ۱۶ دسمبر ۲۰۲۶",
      timeEn: "7:00 PM Onwards",
      venueEn: "Haveli Courtyard, Defence Phase V, Lahore",
      venueUrdu: "حویلی کورٹ یارڈ، ڈیفنس فیز ۵، لاہور",
      descriptionEn: "A golden floral evening adorned with marigolds, turmeric, and blessings.",
      descriptionUrdu: "گیندے کے پھولوں، ابٹن اور بہاروں کا سنہرا جشن",
      accentColor: "#FFB300",
      themeTag: "Golden Sarson & Marigolds",
      videoPath: "/videos/scene04_mayun.mp4",
    },
    mehndi: {
      titleEn: "MEHNDI KI RAAT",
      titleUrdu: "رنگین مہندی",
      dateEn: "Thursday, Dec 17, 2026",
      dateUrdu: "جمعرات، ۱۷ دسمبر ۲۰۲۶",
      timeEn: "8:30 PM Onwards",
      venueEn: "Royal Palm Golf & Country Club, Lahore",
      venueUrdu: "رائل پام گالف اینڈ کنٹری کلب، لاہور",
      descriptionEn: "Vibrant hues, energetic bhangra beats, henna artistry, and festive canopies.",
      descriptionUrdu: "حنا کے رنگ، بھنگڑے کی دھنیں اور دلکش چھتریاں",
      accentColor: "#00A896",
      themeTag: "Kaleidoscopic Carnival",
      videoPath: "/videos/scene05_mehndi.mp4",
    },
    barat: {
      titleEn: "THE ROYAL BARAT",
      titleUrdu: "شاندار بارات",
      dateEn: "Friday, Dec 18, 2026",
      dateUrdu: "جمعۃ المبارک، ۱۸ دسمبر ۲۰۲۶",
      timeEn: "7:30 PM Onwards",
      venueEn: "The Mughal Grand Banquets, Main Boulevard, Gulberg",
      venueUrdu: "دی مغل گرینڈ بینکوئٹس، گلبرگ، لاہور",
      descriptionEn: "Grand Mughal arches, regal entrance, and solemn celebration of eternal love.",
      descriptionUrdu: "شاہی مغل دربار، باوقار آمد اور دو خاندانوں کا ملن",
      accentColor: "#9E1B32",
      themeTag: "Mughal Splendor & Royalty",
      videoPath: "/videos/scene06_barat.mp4",
    },
  },

  rsvp: {
    deadlineEn: "Please RSVP by December 01, 2026",
    deadlineUrdu: "براہِ کرم یکم دسمبر ۲۰۲۶ تک تشریف آوری سے آگاہ فرمائیں",
    contactPersons: ["Tariq Mahmood: +92 300 1234567", "Farooq Ahmed: +92 321 7654321"],
    phone: "+92 300 1234567",
    email: "celebration@hamzawedszainab.com",
    noteEn: "No boxed gifts please — only your warm prayers and presence.",
    noteUrdu: "صرف آپ کی پرخلوص دعائیں اور تشریف آوری ہمارے لیے انمول تحفہ ہیں",
  },

  messages: {
    welcomeUrdu: "خوش آمدید",
    bismillahUrdu: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    celebrationOfLoveEn: "A Celebration of Love & Heritage",
    celebrationOfLoveUrdu: "دو دلوں کا ملن، ایک خوبصورت داستانِ محبت",
    journeyIntroEn: "Every great love story deserves an unforgettable cinematic celebration.",
    journeyIntroUrdu: "ہر سچی محبت کا سفر ایک یادگار جشن کا مستحق ہے",
    dholPromptEn: "Tap the Dhol Three Times to Reveal the Big Day!",
    dholPromptUrdu: "شادی کی تاریخ جاننے کے لیے ڈھول پر ۳ بار ضرب لگائیں",
    dholRevealTitleEn: "THE SACRED WEDDING DAY",
    countdownTitleEn: "The Celebration Is Almost Here",
    countdownTitleUrdu: "خوشیوں کی گھڑیاں قریب ہیں",
    finaleInvitationEn: "Together with our families, we joyfully invite you to celebrate our wedding",
    finaleInvitationUrdu: "ہم دونوں خاندان نہایت مسرت کے ساتھ آپ کو اپنی شادی میں شرکت کی دعوت دیتے ہیں",
    closingBlessingEn: "We Can't Wait To Celebrate With You!",
    closingBlessingUrdu: "سدا خوش رہیں اور ہماری خوشیوں کو دوبالا کریں",
    truckSlogans: [
      { urdu: "دیکھ مگر پیار سے", roman: "Dekh Magar Pyar Se", meaning: "Look, but with love" },
      { urdu: "سدا خوش رہو", roman: "Sada Khush Raho", meaning: "Always stay blessed" },
      { urdu: "فاصلہ رکھیں ورنہ پیار ہو جائے گا", roman: "Fasla Rakhain Warna Pyar Ho Jaye Ga", meaning: "Keep distance, or you might fall in love" },
      { urdu: "جانِ من تیری یاد میں", roman: "Jaan-e-Mann Teri Yaad Mein", meaning: "In sweet memory of my beloved" },
      { urdu: "ماشاءاللہ", roman: "Masha'Allah", meaning: "As God has willed" },
    ],
  },

  media: {
    soundtrackPath: "/audio/trending_dhol_beat.mp3",
    soundtrackName: "Trending Punjabi Bhangra Dhol Beats",
    dholHitSfxPath: "/audio/dhol_hit.wav",
    videoScenes: {
      scene01Opening: "/videos/scene01_opening.mp4",
      scene02Journey: "/videos/scene02_journey.mp4",
      scene02Lahore: "/videos/scene02_lahore.mp4",
      scene03Dholki: "/videos/scene03_dholki.mp4",
      scene04Sarson: "/videos/scene04_sarson.mp4",
      scene04Mayun: "/videos/scene04_mayun.mp4",
      scene05Mehndi: "/videos/scene05_mehndi.mp4",
      scene06Barat: "/videos/scene06_barat.mp4",
      scene07Dhol: "/videos/scene07_dhol.mp4",
      scene08Countdown: "/videos/scene08_countdown.mp4",
      scene09Finale: "/videos/scene09_finale.mp4",
    },
  },

  theme: {
    colors: {
      emeraldDeep: "#053328",
      tealVibrant: "#00A896",
      royalBlue: "#0B2545",
      mustardGold: "#F4B41A",
      brightMagenta: "#D81B60",
      deepRed: "#9E1B32",
      orangeFestive: "#FF6F00",
      goldMetallic: "#E5A93C",
      warmIvory: "#FFF8E7",
    },
    fps: 30,
    remotionDurationInFrames: 30 * 45, // 45 seconds total for 9 scenes (5s each)
  },
};
