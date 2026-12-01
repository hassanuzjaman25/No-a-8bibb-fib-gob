export interface TimedBubble {
  text: string;
  y: number;
  speakerX: number;
  start: number;
  end: number;
}

export interface PopupSpec {
  kind: 'year' | 'money' | 'clock' | 'items' | 'badge' | 'volunteer';
  text: string;
  start: number;
  end: number;
  y?: number;
}

export interface LogoPopupSpec {
  title: string;
  subtitle?: string;
  start: number;
  end: number;
}

export interface SfxCue {
  file: string;
  at: number;
  volume?: number;
}

export interface CharPlacement {
  key: string;
  x: number;
  bottom: number;
  scale?: number;
  expr?: string;
  pose?: string;
  tilt?: number;
  shadowFace?: boolean;
  blush?: boolean;
  eyesClosed?: boolean;
  tears?: boolean;
  wearGlasses?: boolean;
  wearTupi?: boolean;
  cleanPanjabi?: boolean;
  talking?: boolean;
  talkRanges?: [number, number][];
  facing?: 'left' | 'right';
  walkFromX?: number;
  walkToX?: number;
  lookX?: number;
}

export interface BloodBagPopupSpec {
  label: string;
  side?: 'left' | 'right';
  start: number;
  end: number;
}

export interface FullShot {
  id: string;
  start: number;
  end: number;
  bg: string;
  chars: CharPlacement[];
  bubbles?: TimedBubble[];
  popups?: PopupSpec[];
  logoPopup?: LogoPopupSpec;
  bloodBagPopup?: BloodBagPopupSpec;
  donating?: boolean;
  ctaLines?: string[];
  sfx?: SfxCue[];
  darkVignette?: boolean;
  fromZoom?: number;
  zoom?: number;
  fromFocusX?: number;
  focusX?: number;
  fromFocusY?: number;
  focusY?: number;
  note?: string;
}

export const SHOTS_FULL: FullShot[] = [
  {
    "id": "s01",
    "start": 0.0,
    "end": 3.92,
    "bg": "ad_blood_donation_clean",
    "darkVignette": false,
    "chars": [
      {
        "key": "extra_nurse",
        "x": 475,
        "bottom": 760,
        "scale": 0.94,
        "expr": "warm",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5
      }
    ],
    "popups": [
      {
        "kind": "year",
        "text": "রক্তদান",
        "start": 0.32,
        "end": 3.85,
        "y": 790
      }
    ],
    "fromZoom": 1.0,
    "zoom": 1.06,
    "fromFocusX": 360,
    "focusX": 350,
    "fromFocusY": 475,
    "focusY": 485,
    "note": "ওপেনিং দৃশ্য: পরিচ্ছন্ন রক্তদান কেন্দ্রে ডোনার রক্ত দিচ্ছেন, পাশে নার্স",
    "donating": true
  },
  {
    "id": "s02",
    "start": 3.92,
    "end": 7.5,
    "bg": "ad_blood_donation_clean",
    "darkVignette": false,
    "chars": [
      {
        "key": "extra_nurse",
        "x": 475,
        "bottom": 760,
        "scale": 0.94,
        "expr": "happy",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5
      }
    ],
    "popups": [
      {
        "kind": "badge",
        "text": "একটি মানুষের জীবন বাঁচানোর মাধ্যম",
        "start": 4.4,
        "end": 7.45,
        "y": 790
      }
    ],
    "fromZoom": 1.06,
    "zoom": 1.13,
    "fromFocusX": 350,
    "focusX": 340,
    "fromFocusY": 485,
    "focusY": 490,
    "note": "এটি একটি মানুষের জীবন বাঁচানোর মাধ্যম (ব্লাড ব্যাগ পূর্ণ হচ্ছে)",
    "donating": true
  },
  {
    "id": "s03",
    "start": 7.5,
    "end": 10.64,
    "bg": "ad_hospital_corridor_poster",
    "darkVignette": true,
    "sfx": [
      {
        "file": "whoosh.wav",
        "at": 7.55,
        "volume": 0.1
      },
      {
        "file": "footsteps.wav",
        "at": 8.6,
        "volume": 0.12
      }
    ],
    "chars": [
      {
        "key": "extra_passer1",
        "x": 205,
        "bottom": 760,
        "scale": 0.94,
        "expr": "normal",
        "pose": "walk",
        "walkFromX": 225,
        "walkToX": 145,
        "facing": "left"
      },
      {
        "key": "caller",
        "x": 360,
        "bottom": 765,
        "scale": 1.0,
        "expr": "worried",
        "pose": "stand",
        "facing": "right"
      },
      {
        "key": "extra_passer2",
        "x": 515,
        "bottom": 760,
        "scale": 0.94,
        "expr": "normal",
        "pose": "walk",
        "walkFromX": 495,
        "walkToX": 575,
        "facing": "right"
      },
      {
        "key": "extra_passer3",
        "x": 595,
        "bottom": 755,
        "scale": 0.9,
        "expr": "normal",
        "pose": "walk",
        "walkFromX": 575,
        "walkToX": 655,
        "facing": "right"
      }
    ],
    "popups": [
      {
        "kind": "clock",
        "text": "চরম বিপদে অসহায় মানুষ",
        "start": 8.4,
        "end": 10.6
      }
    ],
    "fromZoom": 1.0,
    "zoom": 1.05,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 485,
    "note": "অসহায় মানুষের পাশ থেকে আশেপাশের মানুষগুলো মুখ ফিরিয়ে চলে যাচ্ছে!"
  },
  {
    "id": "s04",
    "start": 10.64,
    "end": 13.8,
    "bg": "ad_hospital_corridor_poster",
    "darkVignette": true,
    "chars": [
      {
        "key": "extra_passer1",
        "x": 145,
        "bottom": 760,
        "scale": 0.94,
        "expr": "normal",
        "pose": "walk",
        "walkFromX": 145,
        "walkToX": -95,
        "facing": "left"
      },
      {
        "key": "caller",
        "x": 360,
        "bottom": 765,
        "scale": 1.0,
        "expr": "sad",
        "pose": "head_down",
        "facing": "right",
        "shadowFace": true
      },
      {
        "key": "extra_passer2",
        "x": 575,
        "bottom": 760,
        "scale": 0.94,
        "expr": "normal",
        "pose": "walk",
        "walkFromX": 575,
        "walkToX": 825,
        "facing": "right"
      },
      {
        "key": "extra_passer3",
        "x": 655,
        "bottom": 755,
        "scale": 0.9,
        "expr": "normal",
        "pose": "walk",
        "walkFromX": 655,
        "walkToX": 890,
        "facing": "right"
      }
    ],
    "fromZoom": 1.05,
    "zoom": 1.12,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 485,
    "focusY": 495,
    "note": "সবাই চলে যাওয়ার পর অসহায় মানুষটা একা হয়ে পড়েছেন...",
    "sfx": [
      {
        "file": "footsteps.wav",
        "at": 10.75,
        "volume": 0.1
      }
    ]
  },
  {
    "id": "s05",
    "start": 13.8,
    "end": 17.45,
    "bg": "ad_hospital_corridor_poster",
    "darkVignette": false,
    "sfx": [
      {
        "file": "footsteps.wav",
        "at": 13.9,
        "volume": 0.12
      }
    ],
    "chars": [
      {
        "key": "caller",
        "x": 210,
        "bottom": 765,
        "expr": "worried",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "borshon",
        "x": 510,
        "bottom": 765,
        "expr": "warm",
        "pose": "walk",
        "walkFromX": 580,
        "walkToX": 510,
        "facing": "left",
        "lookX": -3.5
      }
    ],
    "logoPopup": {
      "title": "ইনসাফ ফাউন্ডেশন",
      "subtitle": "মানবতার সেবায়, ইনসাফের সাথে",
      "start": 15.35,
      "end": 17.45
    },
    "fromZoom": 1.12,
    "zoom": 1.04,
    "fromFocusX": 350,
    "focusX": 360,
    "fromFocusY": 505,
    "focusY": 510,
    "note": "ব্র্যান্ডের নাম বলার সাথে সাথে বড় করে ইনসাফ ফাউন্ডেশনের আসল লোগো পপ-আপ! লোগো যাতে মুখ না ঢাকে তাই ফোকাস এবং পজিশন আপডেট করা হয়েছে।"
  },
  {
    "id": "s06",
    "start": 17.45,
    "end": 20.6,
    "bg": "ad_hospital_ward_mother",
    "darkVignette": true,
    "sfx": [
      {
        "file": "phone_ring.wav",
        "at": 17.65,
        "volume": 0.11
      }
    ],
    "chars": [
      {
        "key": "caller",
        "x": 515,
        "bottom": 770,
        "expr": "sad",
        "pose": "phone_ear",
        "facing": "left",
        "tears": true,
        "talkRanges": [
          [
            20.35,
            20.6
          ]
        ]
      }
    ],
    "fromZoom": 1.0,
    "zoom": 1.08,
    "fromFocusX": 360,
    "focusX": 420,
    "fromFocusY": 475,
    "focusY": 495,
    "note": "হসপিটাল ওয়ার্ডে অসুস্থ মায়ের পাশে কান্নারত কলার ফোনে কথা বলছে"
  },
  {
    "id": "s07",
    "start": 20.6,
    "end": 23.55,
    "bg": "ad_hospital_ward_mother",
    "darkVignette": true,
    "chars": [
      {
        "key": "caller",
        "x": 515,
        "bottom": 770,
        "expr": "sad",
        "pose": "phone_ear",
        "facing": "left",
        "tears": true,
        "talkRanges": [
          [
            20.6,
            23.45
          ]
        ]
      }
    ],
    "bubbles": [
      {
        "text": "বাবা, আমার এক ব্যাগ রক্ত লাগবে...",
        "y": 148,
        "speakerX": 515,
        "start": 20.7,
        "end": 23.5
      }
    ],
    "fromZoom": 1.08,
    "zoom": 1.18,
    "fromFocusX": 420,
    "focusX": 475,
    "fromFocusY": 495,
    "focusY": 515,
    "note": "বাবা, আমার এক ব্যাগ রক্ত লাগবে... (বাম পাশে রক্তের ব্যাগ পপ-আপ!)",
    "bloodBagPopup": {
      "label": "১ ব্যাগ রক্ত",
      "side": "left",
      "start": 21.85,
      "end": 23.55
    }
  },
  {
    "id": "s08",
    "start": 23.55,
    "end": 26.58,
    "bg": "ad_hospital_ward_mother",
    "darkVignette": true,
    "chars": [
      {
        "key": "caller",
        "x": 515,
        "bottom": 770,
        "expr": "sad",
        "pose": "phone_ear",
        "facing": "left",
        "tears": true,
        "talkRanges": [
          [
            23.55,
            26.5
          ]
        ]
      }
    ],
    "bubbles": [
      {
        "text": "আমার মা খুব অসুস্থ...",
        "y": 148,
        "speakerX": 515,
        "start": 23.6,
        "end": 25.55
      }
    ],
    "fromZoom": 1.18,
    "zoom": 1.06,
    "fromFocusX": 475,
    "focusX": 350,
    "fromFocusY": 515,
    "focusY": 490,
    "note": "অসুস্থ মা + এক ব্যাগ রক্তের জন্য (বাম পাশে রক্তের ব্যাগ পপ-আপ!)",
    "bloodBagPopup": {
      "label": "১ ব্যাগ রক্ত",
      "side": "left",
      "start": 25.35,
      "end": 26.58
    }
  },
  {
    "id": "s09a",
    "start": 26.58,
    "end": 28.6,
    "bg": "ad_busy_crowd_street",
    "darkVignette": true,
    "sfx": [
      {
        "file": "footsteps.wav",
        "at": 26.65,
        "volume": 0.13
      }
    ],
    "chars": [
      {
        "key": "extra_crowd4",
        "x": 120,
        "bottom": 745,
        "scale": 0.88,
        "expr": "normal",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.0
      },
      {
        "key": "caller",
        "x": 270,
        "bottom": 768,
        "scale": 0.98,
        "expr": "sad",
        "pose": "walk",
        "walkFromX": 145,
        "walkToX": 290,
        "facing": "right",
        "tears": true,
        "talkRanges": [
          [
            26.6,
            28.55
          ]
        ]
      },
      {
        "key": "extra_passer1",
        "x": 420,
        "bottom": 755,
        "scale": 0.92,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      },
      {
        "key": "extra_passer2",
        "x": 525,
        "bottom": 760,
        "scale": 0.94,
        "expr": "normal",
        "pose": "stand",
        "facing": "left"
      },
      {
        "key": "extra_crowd5",
        "x": 625,
        "bottom": 752,
        "scale": 0.9,
        "expr": "normal",
        "pose": "stand",
        "facing": "left"
      }
    ],
    "popups": [
      {
        "kind": "items",
        "text": "হাজারো মানুষের কাছে ছুটে গেছি...",
        "start": 26.75,
        "end": 28.55
      }
    ],
    "fromZoom": 1.0,
    "zoom": 1.06,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 485,
    "note": "ব্যস্ত রাস্তায়/হসপিটালের সামনে হাজারো মানুষের কাছে ছুটে গিয়ে সাহায্যের আকুতি!"
  },
  {
    "id": "s09b",
    "start": 28.6,
    "end": 30.5,
    "bg": "ad_busy_crowd_street",
    "darkVignette": true,
    "sfx": [
      {
        "file": "footsteps.wav",
        "at": 28.68,
        "volume": 0.11
      }
    ],
    "chars": [
      {
        "key": "extra_crowd4",
        "x": 120,
        "bottom": 745,
        "scale": 0.88,
        "expr": "normal",
        "pose": "walk",
        "walkFromX": 120,
        "walkToX": -60,
        "facing": "left"
      },
      {
        "key": "caller",
        "x": 290,
        "bottom": 768,
        "scale": 0.98,
        "expr": "sad",
        "pose": "head_down",
        "facing": "right",
        "tears": true,
        "shadowFace": true,
        "talkRanges": [
          [
            28.6,
            30.4
          ]
        ]
      },
      {
        "key": "extra_passer1",
        "x": 420,
        "bottom": 755,
        "scale": 0.92,
        "expr": "normal",
        "pose": "walk",
        "walkFromX": 420,
        "walkToX": 585,
        "facing": "right"
      },
      {
        "key": "extra_passer2",
        "x": 525,
        "bottom": 760,
        "scale": 0.94,
        "expr": "normal",
        "pose": "walk",
        "walkFromX": 525,
        "walkToX": 710,
        "facing": "right"
      },
      {
        "key": "extra_crowd5",
        "x": 625,
        "bottom": 752,
        "scale": 0.9,
        "expr": "normal",
        "pose": "walk",
        "walkFromX": 625,
        "walkToX": 820,
        "facing": "right"
      }
    ],
    "popups": [
      {
        "kind": "clock",
        "text": "কিন্তু কারো সাহায্য পাইনি...",
        "start": 28.75,
        "end": 30.45
      }
    ],
    "fromZoom": 1.06,
    "zoom": 1.16,
    "fromFocusX": 360,
    "focusX": 325,
    "fromFocusY": 485,
    "focusY": 500,
    "note": "কেউ সাহায্য না করে চলে যাচ্ছে, অসহায় মানুষটি ভেঙে পড়ছেন..."
  },
  {
    "id": "s10",
    "start": 30.5,
    "end": 34.18,
    "bg": "ad_hospital_corridor_poster",
    "darkVignette": false,
    "chars": [
      {
        "key": "caller",
        "x": 325,
        "bottom": 765,
        "expr": "worried",
        "pose": "phone_ear",
        "facing": "right",
        "lookX": 3.5,
        "talkRanges": [
          [
            30.55,
            33.95
          ]
        ]
      }
    ],
    "popups": [
      {
        "kind": "badge",
        "text": "হসপিটালের দেয়ালের পোস্টার",
        "start": 31.38,
        "end": 34.14
      }
    ],
    "fromZoom": 1.08,
    "zoom": 1.24,
    "fromFocusX": 370,
    "focusX": 495,
    "fromFocusY": 465,
    "focusY": 370,
    "note": "দেয়ালের পোস্টারের (আসল লোগোসহ) দিকে স্মুথ ক্যামেরা জুম!"
  },
  {
    "id": "s11",
    "start": 34.18,
    "end": 37.8,
    "bg": "ad_hospital_corridor_poster",
    "darkVignette": false,
    "sfx": [
      {
        "file": "whoosh.wav",
        "at": 34.25,
        "volume": 0.12
      },
      {
        "file": "footsteps.wav",
        "at": 35.4,
        "volume": 0.13
      }
    ],
    "chars": [
      {
        "key": "borshon",
        "x": 265,
        "bottom": 765,
        "expr": "warm",
        "pose": "walk",
        "walkFromX": 175,
        "walkToX": 275,
        "facing": "right"
      },
      {
        "key": "rakibul",
        "x": 395,
        "bottom": 765,
        "expr": "warm",
        "pose": "walk",
        "walkFromX": 305,
        "walkToX": 405,
        "facing": "right"
      },
      {
        "key": "shanto",
        "x": 525,
        "bottom": 765,
        "expr": "warm",
        "pose": "walk",
        "walkFromX": 435,
        "walkToX": 535,
        "facing": "right"
      }
    ],
    "popups": [
      {
        "kind": "badge",
        "text": "কোনো কিছু না ভেবেই...",
        "start": 35.45,
        "end": 37.75
      }
    ],
    "fromZoom": 1.0,
    "zoom": 1.08,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475,
    "note": "ঠিক তখনই, কোনো কিছু না ভেবেই স্বেচ্ছাসেবীরা বের হয়ে পড়েন"
  },
  {
    "id": "s12",
    "start": 37.8,
    "end": 40.7,
    "bg": "ad_day_night_rush",
    "darkVignette": false,
    "sfx": [
      {
        "file": "whoosh.wav",
        "at": 37.85,
        "volume": 0.11
      },
      {
        "file": "footsteps.wav",
        "at": 38.1,
        "volume": 0.14
      }
    ],
    "chars": [
      {
        "key": "borshon",
        "x": 240,
        "bottom": 765,
        "scale": 0.96,
        "expr": "warm",
        "pose": "walk",
        "walkFromX": 115,
        "walkToX": 345,
        "facing": "right"
      },
      {
        "key": "rana",
        "x": 370,
        "bottom": 765,
        "scale": 0.96,
        "expr": "warm",
        "pose": "walk",
        "walkFromX": 245,
        "walkToX": 475,
        "facing": "right"
      },
      {
        "key": "yasin",
        "x": 500,
        "bottom": 765,
        "scale": 0.96,
        "expr": "warm",
        "pose": "walk",
        "walkFromX": 375,
        "walkToX": 605,
        "facing": "right"
      }
    ],
    "popups": [
      {
        "kind": "year",
        "text": "রাত-দিন উপেক্ষা করে • ২৪ ঘণ্টা সেবায়",
        "start": 38.05,
        "end": 40.65,
        "y": 805
      }
    ],
    "fromZoom": 1.0,
    "zoom": 1.08,
    "fromFocusX": 360,
    "focusX": 375,
    "fromFocusY": 475,
    "focusY": 475,
    "note": "দিন থেকে রাতের স্প্লিট রাস্তায় রাত-দিন উপেক্ষা করে ছুটে যাচ্ছেন স্বেচ্ছাসেবীরা!"
  },
  {
    "id": "s13",
    "start": 40.7,
    "end": 44.8,
    "bg": "ad_volunteers_hero_stage",
    "darkVignette": false,
    "chars": [
      {
        "key": "borshon",
        "x": 260,
        "bottom": 760,
        "scale": 0.94,
        "expr": "warm",
        "pose": "stand",
        "facing": "right"
      },
      {
        "key": "rana",
        "x": 360,
        "bottom": 760,
        "scale": 0.94,
        "expr": "warm",
        "pose": "stand",
        "facing": "right"
      },
      {
        "key": "rakibul",
        "x": 460,
        "bottom": 760,
        "scale": 0.94,
        "expr": "warm",
        "pose": "stand",
        "facing": "right"
      },
      {
        "key": "shanto",
        "x": 560,
        "bottom": 760,
        "scale": 0.94,
        "expr": "warm",
        "pose": "stand",
        "facing": "right"
      },
      {
        "key": "nirob",
        "x": 660,
        "bottom": 760,
        "scale": 0.94,
        "expr": "warm",
        "pose": "stand",
        "facing": "left"
      },
      {
        "key": "israfil",
        "x": 760,
        "bottom": 760,
        "scale": 0.94,
        "expr": "warm",
        "pose": "stand",
        "facing": "left"
      },
      {
        "key": "yasin",
        "x": 860,
        "bottom": 760,
        "scale": 0.94,
        "expr": "warm",
        "pose": "stand",
        "facing": "left"
      }
    ],
    "popups": [
      {
        "kind": "volunteer",
        "text": "নিবেদিতপ্রাণ রক্তযোদ্ধা • ইনসাফ ফাউন্ডেশন",
        "start": 40.95,
        "end": 44.72,
        "y": 805
      }
    ],
    "fromZoom": 1.18,
    "zoom": 1.02,
    "fromFocusX": 340,
    "focusX": 560,
    "fromFocusY": 515,
    "focusY": 485,
    "note": "প্যানোরামিক গ্লাইডে ইনসাফ ফাউন্ডেশনের একঝাঁক নিবেদিতপ্রাণ রক্তযোদ্ধা!"
  },
  {
    "id": "s14",
    "start": 44.8,
    "end": 48.15,
    "bg": "ad_blood_donation_clean",
    "darkVignette": false,
    "donating": true,
    "chars": [
      {
        "key": "extra_nurse",
        "x": 495,
        "bottom": 760,
        "scale": 0.92,
        "expr": "warm",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5
      }
    ],
    "popups": [
      {
        "kind": "badge",
        "text": "নিঃস্বার্থ রক্তদান",
        "start": 45.25,
        "end": 48.08,
        "y": 790
      }
    ],
    "fromZoom": 1.0,
    "zoom": 1.08,
    "fromFocusX": 360,
    "focusX": 350,
    "fromFocusY": 475,
    "focusY": 485,
    "note": "নিজের কোনো স্বার্থ ছাড়াই, বুকের তাজা রক্ত দান"
  },
  {
    "id": "s15",
    "start": 48.15,
    "end": 51.03,
    "bg": "ad_happy_family_ward",
    "darkVignette": false,
    "chars": [
      {
        "key": "caller",
        "x": 448,
        "bottom": 768,
        "scale": 0.96,
        "expr": "happy",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5
      },
      {
        "key": "borshon",
        "x": 572,
        "bottom": 768,
        "scale": 0.96,
        "expr": "happy",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5
      }
    ],
    "popups": [
      {
        "kind": "year",
        "text": "হাসি ফোটে অসহায় পরিবারের মুখে",
        "start": 48.45,
        "end": 50.98,
        "y": 805
      }
    ],
    "fromZoom": 1.0,
    "zoom": 1.08,
    "fromFocusX": 360,
    "focusX": 345,
    "fromFocusY": 475,
    "focusY": 480,
    "note": "রোদঝলমলে ওয়ার্ডে সুস্থ হয়ে হাসিমুখে বসে থাকা মা ও কৃতজ্ঞ পরিবার!"
  },
  {
    "id": "s16",
    "start": 51.03,
    "end": 54.11,
    "bg": "ad_blooming_flower_hope",
    "darkVignette": false,
    "sfx": [
      {
        "file": "morning_birds.wav",
        "at": 51.15,
        "volume": 0.08
      }
    ],
    "chars": [],
    "popups": [
      {
        "kind": "badge",
        "text": "রক্তদান শুধু রক্ত দেওয়া নয়",
        "start": 52.05,
        "end": 54.05,
        "y": 785
      }
    ],
    "fromZoom": 1.0,
    "zoom": 1.05,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 450,
    "focusY": 445,
    "note": "ছোট শুকনো চারাগাছ ধীরে ধীরে বেড়ে উঠছে"
  },
  {
    "id": "s17",
    "start": 54.11,
    "end": 57.71,
    "bg": "ad_blooming_flower_hope",
    "darkVignette": false,
    "chars": [],
    "popups": [
      {
        "kind": "year",
        "text": "শুকিয়ে যাওয়া ফুলকে নতুন জীবন দেওয়া",
        "start": 54.55,
        "end": 57.65,
        "y": 785
      }
    ],
    "fromZoom": 1.05,
    "zoom": 1.12,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 445,
    "focusY": 420,
    "note": "চারাগাছটি বড় হয়ে তাজা লাল গোলাপ ফুটে উঠছে!"
  },
  {
    "id": "s18",
    "start": 57.71,
    "end": 61.15,
    "bg": "ad_volunteers_hero_stage",
    "darkVignette": false,
    "chars": [
      {
        "key": "borshon",
        "x": 260,
        "bottom": 760,
        "scale": 0.94,
        "expr": "warm",
        "pose": "stand",
        "facing": "right"
      },
      {
        "key": "rana",
        "x": 360,
        "bottom": 760,
        "scale": 0.94,
        "expr": "warm",
        "pose": "stand",
        "facing": "right"
      },
      {
        "key": "rakibul",
        "x": 460,
        "bottom": 760,
        "scale": 0.94,
        "expr": "warm",
        "pose": "stand",
        "facing": "right"
      },
      {
        "key": "shanto",
        "x": 560,
        "bottom": 760,
        "scale": 0.94,
        "expr": "warm",
        "pose": "stand",
        "facing": "right"
      },
      {
        "key": "nirob",
        "x": 660,
        "bottom": 760,
        "scale": 0.94,
        "expr": "warm",
        "pose": "stand",
        "facing": "left"
      },
      {
        "key": "israfil",
        "x": 760,
        "bottom": 760,
        "scale": 0.94,
        "expr": "warm",
        "pose": "stand",
        "facing": "left"
      },
      {
        "key": "yasin",
        "x": 860,
        "bottom": 760,
        "scale": 0.94,
        "expr": "warm",
        "pose": "stand",
        "facing": "left"
      }
    ],
    "popups": [
      {
        "kind": "badge",
        "text": "আসুন, মহৎ কাজে এগিয়ে আসি",
        "start": 57.95,
        "end": 61.08,
        "y": 805
      }
    ],
    "fromZoom": 1.12,
    "zoom": 1.0,
    "fromFocusX": 560,
    "focusX": 560,
    "fromFocusY": 505,
    "focusY": 475,
    "note": "৭ স্বেচ্ছাসেবীর একসাথে অনুপ্রেরণামূলক ওয়াইড পুল-ব্যাক"
  },
  {
    "id": "s19",
    "start": 61.15,
    "end": 63.23,
    "bg": "ad_volunteers_hero_stage",
    "darkVignette": false,
    "chars": [
      {
        "key": "borshon",
        "x": 260,
        "bottom": 760,
        "scale": 0.94,
        "expr": "warm",
        "pose": "stand",
        "facing": "right"
      },
      {
        "key": "rana",
        "x": 360,
        "bottom": 760,
        "scale": 0.94,
        "expr": "warm",
        "pose": "stand",
        "facing": "right"
      },
      {
        "key": "rakibul",
        "x": 460,
        "bottom": 760,
        "scale": 0.94,
        "expr": "warm",
        "pose": "stand",
        "facing": "right"
      },
      {
        "key": "shanto",
        "x": 560,
        "bottom": 760,
        "scale": 0.94,
        "expr": "warm",
        "pose": "stand",
        "facing": "right"
      },
      {
        "key": "nirob",
        "x": 660,
        "bottom": 760,
        "scale": 0.94,
        "expr": "warm",
        "pose": "stand",
        "facing": "left"
      },
      {
        "key": "israfil",
        "x": 760,
        "bottom": 760,
        "scale": 0.94,
        "expr": "warm",
        "pose": "stand",
        "facing": "left"
      },
      {
        "key": "yasin",
        "x": 860,
        "bottom": 760,
        "scale": 0.94,
        "expr": "warm",
        "pose": "stand",
        "facing": "left"
      }
    ],
    "popups": [
      {
        "kind": "year",
        "text": "দাঁড়াই অসহায় মানুষের পাশে",
        "start": 61.25,
        "end": 63.18,
        "y": 805
      }
    ],
    "fromZoom": 1.0,
    "zoom": 1.04,
    "fromFocusX": 560,
    "focusX": 560,
    "fromFocusY": 475,
    "focusY": 475,
    "note": "দাঁড়াই অসহায় মানুষের পাশে"
  },
  {
    "id": "s20",
    "start": 63.23,
    "end": 66.6,
    "bg": "ad_hero_blood_drop",
    "darkVignette": true,
    "chars": [],
    "ctaLines": [
      "জয় হোক মানবতার...",
      "বেড়ে উঠুক মানবিকতা"
    ],
    "fromZoom": 1.0,
    "zoom": 1.04,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 450,
    "focusY": 450,
    "note": "গ্র্যান্ড আউট্রো কার্ড (বড় আসল লোগো + মানবতায় ইনসাফ ফাউন্ডেশন)"
  }
];
