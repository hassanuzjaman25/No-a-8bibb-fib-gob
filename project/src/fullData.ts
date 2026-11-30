export interface TimedBubble {
  text: string;
  y: number;
  speakerX: number;
  start: number;
  end: number;
}

export interface PopupSpec {
  kind: 'year' | 'money' | 'clock' | 'items' | 'badge';
  text: string;
  start: number;
  end: number;
  y?: number;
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
}

export interface FullShot {
  id: string;
  start: number;
  end: number;
  bg: string;
  chars: CharPlacement[];
  bubbles?: TimedBubble[];
  popups?: PopupSpec[];
  ctaLines?: string[];
  sfx?: SfxCue[];
  trunkOpen?: boolean;
  calendarNoteVisible?: boolean;
  nightTint?: boolean;
  dawnTint?: boolean;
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
    "end": 3.04,
    "bg": "abbas_room_calendar_wall",
    "darkVignette": true,
    "sfx": [
      {
        "file": "clock_tick.wav",
        "at": 0.3,
        "volume": 0.25
      }
    ],
    "chars": [
      {
        "key": "jahid",
        "x": 465,
        "bottom": 765,
        "expr": "upset",
        "pose": "stand",
        "facing": "left"
      }
    ],
    "popups": [
      {
        "kind": "year",
        "text": "১১ বছর",
        "start": 1.1,
        "end": 3.04
      }
    ],
    "note": "আব্বার ঘরের দেয়ালে এগারো বছর ধইরা...",
    "fromZoom": 1.0,
    "zoom": 1.04,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s02",
    "start": 3.04,
    "end": 5.44,
    "bg": "calendar_closeup_detail",
    "darkVignette": true,
    "sfx": [
      {
        "file": "paper_flip.wav",
        "at": 3.15,
        "volume": 0.28
      }
    ],
    "chars": [],
    "popups": [
      {
        "kind": "badge",
        "text": "দেয়ালের ক্যালেন্ডার",
        "start": 3.4,
        "end": 5.44
      }
    ],
    "note": "একটা ক্যালেন্ডার ঝুলত।",
    "fromZoom": 1.0,
    "zoom": 1.025,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s03",
    "start": 5.44,
    "end": 8.7,
    "bg": "calendar_closeup_detail",
    "darkVignette": true,
    "chars": [],
    "popups": [
      {
        "kind": "items",
        "text": "প্রতি মাসে তিনটি তারিখে লাল গোল দাগ",
        "start": 5.8,
        "end": 8.7
      }
    ],
    "note": "প্রতি মাসে তিনটা তারিখে লাল কলমের গোল দাগ।",
    "fromZoom": 1.025,
    "zoom": 1.05,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s04",
    "start": 8.7,
    "end": 12.2,
    "bg": "abbas_room_calendar_wall",
    "darkVignette": true,
    "chars": [
      {
        "key": "jahid",
        "x": 465,
        "bottom": 765,
        "expr": "sad",
        "pose": "stand",
        "facing": "left",
        "shadowFace": true
      }
    ],
    "note": "আব্বা মারা যাওয়ার পর আমি বুঝলাম, ওই দাগগুলা কীসের।",
    "fromZoom": 1.0,
    "zoom": 1.017,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s05",
    "start": 12.2,
    "end": 15.1,
    "bg": "abbas_room_calendar_wall",
    "darkVignette": true,
    "chars": [
      {
        "key": "jahid",
        "x": 465,
        "bottom": 765,
        "expr": "sad",
        "pose": "head_down",
        "facing": "left",
        "shadowFace": true,
        "tears": true
      }
    ],
    "note": "আর বুঝার পর আমি আর দাঁড়াইয়া থাকতে পারি নাই।",
    "fromZoom": 1.017,
    "zoom": 1.033,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s06",
    "start": 15.1,
    "end": 16.65,
    "bg": "abbas_room_calendar_wall",
    "darkVignette": true,
    "chars": [
      {
        "key": "jahid",
        "x": 465,
        "bottom": 765,
        "expr": "sad",
        "pose": "sit_floor",
        "facing": "left",
        "shadowFace": true,
        "tears": true
      }
    ],
    "note": "(ক্যালেন্ডারের সামনে ভেঙে পড়া)",
    "fromZoom": 1.033,
    "zoom": 1.05,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s07",
    "start": 16.65,
    "end": 19.7,
    "bg": "uttara_flat_living",
    "sfx": [
      {
        "file": "whoosh.wav",
        "at": 16.7,
        "volume": 0.22
      }
    ],
    "chars": [
      {
        "key": "jahid",
        "x": 360,
        "bottom": 775,
        "expr": "normal",
        "pose": "stand"
      }
    ],
    "popups": [
      {
        "kind": "badge",
        "text": "জাহিদ • ৩৪ বছর • উত্তরা, ঢাকা",
        "start": 17.1,
        "end": 19.7
      }
    ],
    "note": "আমি জাহিদ। বয়স চৌত্রিশ। ঢাকার উত্তরায় থাকি।",
    "fromZoom": 1.0,
    "zoom": 1.04,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s08",
    "start": 19.7,
    "end": 22.99,
    "bg": "telecom_office_desk",
    "chars": [
      {
        "key": "jahid",
        "x": 320,
        "bottom": 765,
        "expr": "normal",
        "pose": "stand"
      }
    ],
    "popups": [
      {
        "kind": "badge",
        "text": "টেলিকম কোম্পানি",
        "start": 20.6,
        "end": 22.99
      }
    ],
    "note": "একটা টেলিকম কোম্পানিতে চাকরি করি।",
    "fromZoom": 1.0,
    "zoom": 1.025,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s09",
    "start": 22.99,
    "end": 25.0,
    "bg": "telecom_office_desk",
    "chars": [
      {
        "key": "jahid",
        "x": 320,
        "bottom": 765,
        "expr": "warm",
        "pose": "stand"
      }
    ],
    "popups": [
      {
        "kind": "money",
        "text": "বেতন: ৪৫,০০০ টাকা",
        "start": 23.2,
        "end": 25.0
      }
    ],
    "note": "বেতন পঁয়তাল্লিশ হাজার টাকা।",
    "fromZoom": 1.025,
    "zoom": 1.05,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s10",
    "start": 25.0,
    "end": 26.6,
    "bg": "uttara_flat_living",
    "chars": [
      {
        "key": "jahid",
        "x": 260,
        "bottom": 775,
        "expr": "warm",
        "pose": "stand"
      },
      {
        "key": "rumi",
        "x": 475,
        "bottom": 790,
        "expr": "warm",
        "pose": "stand",
        "facing": "left"
      }
    ],
    "note": "বউ রুমি।",
    "fromZoom": 1.0,
    "zoom": 1.04,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s11",
    "start": 26.6,
    "end": 28.4,
    "bg": "mymensingh_village_home_courtyard",
    "sfx": [
      {
        "file": "morning_birds.wav",
        "at": 26.75,
        "volume": 0.22
      }
    ],
    "chars": [
      {
        "key": "abba",
        "x": 360,
        "bottom": 745,
        "expr": "normal",
        "pose": "stand",
        "wearGlasses": true
      }
    ],
    "popups": [
      {
        "kind": "year",
        "text": "আব্বার বয়স: ৭০ বছর",
        "start": 26.85,
        "end": 28.4
      }
    ],
    "note": "আব্বার বয়স ছিল সত্তর।",
    "fromZoom": 1.0,
    "zoom": 1.018,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s12",
    "start": 28.4,
    "end": 31.4,
    "bg": "mymensingh_village_home_courtyard",
    "darkVignette": true,
    "chars": [
      {
        "key": "abba",
        "x": 360,
        "bottom": 745,
        "expr": "sad",
        "pose": "stand",
        "wearGlasses": true,
        "shadowFace": true
      }
    ],
    "popups": [
      {
        "kind": "year",
        "text": "১১ বছর আগে আম্মা মারা গেছেন",
        "start": 29.0,
        "end": 31.4
      }
    ],
    "note": "আম্মা মারা গেছেন এগারো বছর আগে।",
    "fromZoom": 1.018,
    "zoom": 1.035,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s13",
    "start": 31.4,
    "end": 34.78,
    "bg": "mymensingh_village_home_courtyard",
    "chars": [
      {
        "key": "abba",
        "x": 360,
        "bottom": 745,
        "expr": "upset",
        "pose": "stand",
        "wearGlasses": true
      }
    ],
    "popups": [
      {
        "kind": "badge",
        "text": "ময়মনসিংহ • গ্রামের বাড়ি",
        "start": 31.7,
        "end": 34.78
      }
    ],
    "note": "তারপর থিকা ময়মনসিংহের গ্রামের বাড়িতে আব্বা একাই থাকতেন।",
    "fromZoom": 1.035,
    "zoom": 1.052,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s14",
    "start": 34.78,
    "end": 37.35,
    "bg": "mymensingh_village_home_courtyard",
    "sfx": [
      {
        "file": "footsteps.wav",
        "at": 35.1,
        "volume": 0.24
      }
    ],
    "chars": [
      {
        "key": "jahid",
        "x": 240,
        "bottom": 765,
        "expr": "warm",
        "pose": "walk",
        "walkFromX": 170,
        "walkToX": 270
      },
      {
        "key": "abba",
        "x": 465,
        "bottom": 750,
        "expr": "happy",
        "pose": "stand",
        "facing": "left",
        "wearGlasses": true,
        "blush": true
      }
    ],
    "popups": [
      {
        "kind": "year",
        "text": "বছরে ২ বার • দুই ঈদে",
        "start": 35.4,
        "end": 37.35
      }
    ],
    "note": "আমি বাড়ি যাইতাম বছরে দুইবার, দুই ঈদে।",
    "fromZoom": 1.052,
    "zoom": 1.07,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s15",
    "start": 37.35,
    "end": 39.95,
    "bg": "highway_bus_interior",
    "sfx": [
      {
        "file": "bus_hum.wav",
        "at": 37.5,
        "volume": 0.24
      }
    ],
    "chars": [
      {
        "key": "jahid",
        "x": 160,
        "bottom": 868,
        "expr": "normal",
        "pose": "sit_bus",
        "scale": 1.08
      }
    ],
    "popups": [
      {
        "kind": "clock",
        "text": "বাসে ৪ ঘণ্টার রাস্তা",
        "start": 37.9,
        "end": 39.95
      }
    ],
    "note": "বাসে চার ঘণ্টার রাস্তা।",
    "fromZoom": 1.0,
    "zoom": 1.04,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s16",
    "start": 39.95,
    "end": 43.25,
    "bg": "telecom_office_desk",
    "chars": [
      {
        "key": "jahid",
        "x": 325,
        "bottom": 765,
        "expr": "normal",
        "pose": "phone_ear"
      }
    ],
    "popups": [
      {
        "kind": "badge",
        "text": "ফোন: মাসে ৩-৪ বার",
        "start": 40.5,
        "end": 43.25
      }
    ],
    "note": "ফোন দিতাম, মাসে তিন-চারবার। আব্বা সবসময় কইতেন...",
    "fromZoom": 1.0,
    "zoom": 1.04,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s17",
    "start": 43.25,
    "end": 46.55,
    "bg": "abbas_room_calendar_wall",
    "chars": [
      {
        "key": "abba",
        "x": 385,
        "bottom": 780,
        "expr": "warm",
        "pose": "phone_ear",
        "facing": "left",
        "wearGlasses": true,
        "talkRanges": [
          [
            43.95,
            46.5
          ]
        ]
      }
    ],
    "bubbles": [
      {
        "text": "ভালা আছি রে বাজান।\nতুই কাজ কর।",
        "y": 155,
        "speakerX": 385,
        "start": 43.95,
        "end": 46.5
      }
    ],
    "note": "\"ভালা আছি রে বাজান। তুই কাজ কর।\"",
    "fromZoom": 1.0,
    "zoom": 1.04,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s18",
    "start": 46.55,
    "end": 48.05,
    "bg": "telecom_office_desk",
    "chars": [
      {
        "key": "jahid",
        "x": 325,
        "bottom": 765,
        "expr": "normal",
        "pose": "stand"
      }
    ],
    "note": "আমি কাজই করতাম।",
    "fromZoom": 1.0,
    "zoom": 1.04,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s19",
    "start": 48.05,
    "end": 51.4,
    "bg": "abbas_room_calendar_wall",
    "nightTint": true,
    "darkVignette": true,
    "sfx": [
      {
        "file": "night_crickets.wav",
        "at": 48.2,
        "volume": 0.22
      }
    ],
    "chars": [
      {
        "key": "abba",
        "x": 165,
        "bottom": 524,
        "expr": "normal",
        "pose": "bed_lie",
        "eyesClosed": true
      }
    ],
    "popups": [
      {
        "kind": "clock",
        "text": "বৃহস্পতিবার রাত",
        "start": 48.5,
        "end": 51.4
      }
    ],
    "note": "গত বৃহস্পতিবার রাতে আব্বা ঘুমের মধ্যে মারা গেছেন।",
    "fromZoom": 1.0,
    "zoom": 1.04,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s20",
    "start": 51.4,
    "end": 54.6,
    "bg": "mymensingh_village_home_courtyard",
    "dawnTint": true,
    "darkVignette": true,
    "sfx": [
      {
        "file": "footsteps.wav",
        "at": 51.7,
        "volume": 0.24
      }
    ],
    "chars": [
      {
        "key": "kashem_chacha",
        "x": 310,
        "bottom": 745,
        "expr": "worried",
        "pose": "walk",
        "walkFromX": 185,
        "walkToX": 345
      }
    ],
    "popups": [
      {
        "kind": "clock",
        "text": "শুক্রবার ভোর • ফজর",
        "start": 52.1,
        "end": 54.6
      }
    ],
    "note": "শুক্রবার ভোরে কাশেম চাচা ফজরের নামাজে যাওয়ার সময়...",
    "fromZoom": 1.0,
    "zoom": 1.025,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s21",
    "start": 54.6,
    "end": 57.5,
    "bg": "mymensingh_village_home_courtyard",
    "dawnTint": true,
    "darkVignette": true,
    "chars": [
      {
        "key": "kashem_chacha",
        "x": 355,
        "bottom": 745,
        "expr": "worried",
        "pose": "stand"
      }
    ],
    "note": "ডাক দিয়া সাড়া পান নাই।",
    "fromZoom": 1.025,
    "zoom": 1.05,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s22",
    "start": 57.5,
    "end": 60.05,
    "bg": "abbas_room_calendar_wall",
    "dawnTint": true,
    "darkVignette": true,
    "chars": [
      {
        "key": "abba",
        "x": 165,
        "bottom": 524,
        "expr": "normal",
        "pose": "bed_lie",
        "eyesClosed": true
      },
      {
        "key": "kashem_chacha",
        "x": 510,
        "bottom": 760,
        "expr": "worried",
        "pose": "stand",
        "facing": "left"
      }
    ],
    "note": "ভিতরে গিয়া দেখেন, আব্বা চৌকিতে শোয়া।",
    "fromZoom": 1.0,
    "zoom": 1.025,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s23",
    "start": 60.05,
    "end": 62.4,
    "bg": "abbas_room_calendar_wall",
    "dawnTint": true,
    "darkVignette": true,
    "chars": [
      {
        "key": "abba",
        "x": 165,
        "bottom": 524,
        "expr": "normal",
        "pose": "bed_lie",
        "eyesClosed": true
      },
      {
        "key": "kashem_chacha",
        "x": 510,
        "bottom": 760,
        "expr": "sad",
        "pose": "stand",
        "facing": "left"
      }
    ],
    "note": "শান্ত। যেন ঘুমাইতেছেন।",
    "fromZoom": 1.025,
    "zoom": 1.05,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s24",
    "start": 62.4,
    "end": 65.7,
    "bg": "highway_bus_interior",
    "sfx": [
      {
        "file": "phone_ring.wav",
        "at": 62.55,
        "volume": 0.36
      },
      {
        "file": "bus_hum.wav",
        "at": 62.5,
        "volume": 0.2
      }
    ],
    "chars": [
      {
        "key": "jahid",
        "x": 160,
        "bottom": 868,
        "expr": "worried",
        "pose": "sit_bus_phone",
        "scale": 1.08
      }
    ],
    "popups": [
      {
        "kind": "clock",
        "text": "সকাল ৭:৩০ টা • বাসে",
        "start": 62.7,
        "end": 65.7
      }
    ],
    "note": "সাড়ে সাতটায় আমার ফোন বাজল। আমি তখন বাসে।",
    "fromZoom": 1.0,
    "zoom": 1.017,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s25",
    "start": 65.7,
    "end": 67.8,
    "bg": "highway_bus_interior",
    "chars": [
      {
        "key": "jahid",
        "x": 160,
        "bottom": 868,
        "expr": "sad",
        "pose": "sit_bus_phone",
        "shadowFace": true,
        "scale": 1.08
      }
    ],
    "note": "নিজেই বাড়ি যাইতেছিলাম।",
    "fromZoom": 1.017,
    "zoom": 1.033,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s26",
    "start": 67.8,
    "end": 70.28,
    "bg": "highway_bus_interior",
    "darkVignette": true,
    "chars": [
      {
        "key": "jahid",
        "x": 160,
        "bottom": 868,
        "expr": "sad",
        "pose": "sit_bus",
        "shadowFace": true,
        "scale": 1.08
      }
    ],
    "note": "কেন যে সেইদিনই যাইতেছিলাম, আমি জানি না।",
    "fromZoom": 1.033,
    "zoom": 1.05,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s27",
    "start": 70.28,
    "end": 73.2,
    "bg": "mymensingh_village_home_courtyard",
    "sfx": [
      {
        "file": "crowd_murmur.wav",
        "at": 70.6,
        "volume": 0.26
      },
      {
        "file": "footsteps.wav",
        "at": 70.4,
        "volume": 0.24
      }
    ],
    "chars": [
      {
        "key": "villager2",
        "x": 165,
        "bottom": 700,
        "scale": 0.86,
        "expr": "worried",
        "pose": "stand",
        "facing": "right"
      },
      {
        "key": "villager3",
        "x": 245,
        "bottom": 715,
        "scale": 0.88,
        "expr": "sad",
        "pose": "stand",
        "facing": "right"
      },
      {
        "key": "kashem_chacha",
        "x": 455,
        "bottom": 720,
        "scale": 0.9,
        "expr": "sad",
        "pose": "stand",
        "facing": "left"
      },
      {
        "key": "villager1",
        "x": 545,
        "bottom": 715,
        "scale": 0.88,
        "expr": "worried",
        "pose": "whisper",
        "facing": "left"
      },
      {
        "key": "villager4",
        "x": 615,
        "bottom": 730,
        "scale": 0.84,
        "expr": "normal",
        "pose": "stand",
        "facing": "left"
      },
      {
        "key": "jahid",
        "x": 345,
        "bottom": 775,
        "expr": "sad",
        "pose": "walk",
        "walkFromX": 290,
        "walkToX": 355
      }
    ],
    "popups": [
      {
        "kind": "clock",
        "text": "সকাল ১০:০০ টা • উঠান",
        "start": 70.5,
        "end": 73.2
      }
    ],
    "note": "সকাল দশটায় পৌঁছাইলাম। উঠানে মানুষ।",
    "fromZoom": 1.0,
    "zoom": 1.018,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s28",
    "start": 73.2,
    "end": 75.4,
    "bg": "mymensingh_village_home_courtyard",
    "chars": [
      {
        "key": "villager2",
        "x": 165,
        "bottom": 700,
        "scale": 0.86,
        "expr": "worried",
        "pose": "stand",
        "facing": "right"
      },
      {
        "key": "villager3",
        "x": 245,
        "bottom": 715,
        "scale": 0.88,
        "expr": "sad",
        "pose": "stand",
        "facing": "right"
      },
      {
        "key": "kashem_chacha",
        "x": 455,
        "bottom": 720,
        "scale": 0.9,
        "expr": "sad",
        "pose": "stand",
        "facing": "left"
      },
      {
        "key": "villager1",
        "x": 545,
        "bottom": 715,
        "scale": 0.88,
        "expr": "worried",
        "pose": "whisper",
        "facing": "left"
      },
      {
        "key": "villager4",
        "x": 615,
        "bottom": 730,
        "scale": 0.84,
        "expr": "normal",
        "pose": "stand",
        "facing": "left"
      },
      {
        "key": "jahid",
        "x": 355,
        "bottom": 775,
        "expr": "upset",
        "pose": "stand"
      }
    ],
    "note": "কে যেন ফিসফিস কইরা কইল...",
    "fromZoom": 1.018,
    "zoom": 1.035,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s29",
    "start": 75.4,
    "end": 78.0,
    "bg": "mymensingh_village_home_courtyard",
    "chars": [
      {
        "key": "villager2",
        "x": 165,
        "bottom": 700,
        "scale": 0.86,
        "expr": "worried",
        "pose": "stand",
        "facing": "right"
      },
      {
        "key": "villager3",
        "x": 245,
        "bottom": 715,
        "scale": 0.88,
        "expr": "sad",
        "pose": "stand",
        "facing": "right"
      },
      {
        "key": "kashem_chacha",
        "x": 455,
        "bottom": 720,
        "scale": 0.9,
        "expr": "sad",
        "pose": "stand",
        "facing": "left"
      },
      {
        "key": "villager1",
        "x": 545,
        "bottom": 715,
        "scale": 0.88,
        "expr": "upset",
        "pose": "whisper",
        "facing": "left",
        "talkRanges": [
          [
            75.4,
            77.95
          ]
        ]
      },
      {
        "key": "villager4",
        "x": 615,
        "bottom": 730,
        "scale": 0.84,
        "expr": "normal",
        "pose": "stand",
        "facing": "left"
      },
      {
        "key": "jahid",
        "x": 355,
        "bottom": 775,
        "expr": "upset",
        "pose": "stand",
        "shadowFace": true
      }
    ],
    "bubbles": [
      {
        "text": "ঢাকার ছেলে তো\nবছরে দুইবার আসে।",
        "y": 155,
        "speakerX": 525,
        "start": 75.4,
        "end": 77.95
      }
    ],
    "note": "\"ঢাকার ছেলে তো বছরে দুইবার আসে।\"",
    "fromZoom": 1.035,
    "zoom": 1.052,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s30",
    "start": 78.0,
    "end": 80.25,
    "bg": "mymensingh_village_home_courtyard",
    "darkVignette": true,
    "chars": [
      {
        "key": "villager2",
        "x": 165,
        "bottom": 700,
        "scale": 0.86,
        "expr": "worried",
        "pose": "stand",
        "facing": "right"
      },
      {
        "key": "villager3",
        "x": 245,
        "bottom": 715,
        "scale": 0.88,
        "expr": "sad",
        "pose": "stand",
        "facing": "right"
      },
      {
        "key": "kashem_chacha",
        "x": 455,
        "bottom": 720,
        "scale": 0.9,
        "expr": "sad",
        "pose": "stand",
        "facing": "left"
      },
      {
        "key": "villager1",
        "x": 545,
        "bottom": 715,
        "scale": 0.88,
        "expr": "worried",
        "pose": "whisper",
        "facing": "left"
      },
      {
        "key": "villager4",
        "x": 615,
        "bottom": 730,
        "scale": 0.84,
        "expr": "normal",
        "pose": "stand",
        "facing": "left"
      },
      {
        "key": "jahid",
        "x": 355,
        "bottom": 775,
        "expr": "sad",
        "pose": "head_down",
        "shadowFace": true
      }
    ],
    "note": "আমি মাথা নামাইয়া রইলাম।",
    "fromZoom": 1.052,
    "zoom": 1.07,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s31",
    "start": 80.25,
    "end": 83.6,
    "bg": "abbas_room_calendar_wall",
    "darkVignette": true,
    "sfx": [
      {
        "file": "footsteps.wav",
        "at": 80.4,
        "volume": 0.24
      }
    ],
    "chars": [
      {
        "key": "jahid",
        "x": 475,
        "bottom": 765,
        "expr": "sad",
        "pose": "walk",
        "walkFromX": 545,
        "walkToX": 465,
        "facing": "left"
      }
    ],
    "popups": [
      {
        "kind": "items",
        "text": "চৌকি • বালিশের পাশে চশমা",
        "start": 81.1,
        "end": 83.6
      }
    ],
    "note": "ঘরে ঢুকলাম। আব্বার চৌকি। চশমাটা বালিশের পাশে।",
    "fromZoom": 1.0,
    "zoom": 1.017,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s32",
    "start": 83.6,
    "end": 86.4,
    "bg": "abbas_room_calendar_wall",
    "darkVignette": true,
    "chars": [
      {
        "key": "jahid",
        "x": 465,
        "bottom": 765,
        "expr": "upset",
        "pose": "stand",
        "facing": "left"
      }
    ],
    "note": "আর দেয়ালে সেই ক্যালেন্ডার।",
    "fromZoom": 1.017,
    "zoom": 1.033,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s33",
    "start": 86.4,
    "end": 89.8,
    "bg": "abbas_room_calendar_wall",
    "darkVignette": true,
    "chars": [
      {
        "key": "jahid",
        "x": 445,
        "bottom": 765,
        "expr": "sad",
        "pose": "stand",
        "facing": "left",
        "shadowFace": true
      }
    ],
    "note": "আমি কোনোদিন ভালো কইরা দেখি নাই। আইজ দেখলাম।",
    "fromZoom": 1.033,
    "zoom": 1.05,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s34",
    "start": 89.8,
    "end": 93.25,
    "bg": "calendar_closeup_detail",
    "darkVignette": true,
    "sfx": [
      {
        "file": "paper_flip.wav",
        "at": 89.85,
        "volume": 0.26
      }
    ],
    "chars": [],
    "popups": [
      {
        "kind": "items",
        "text": "প্রতি মাসে তিনটি লাল গোল দাগ",
        "start": 90.2,
        "end": 93.25
      }
    ],
    "note": "প্রতি মাসের পাতায় তিনটা কইরা লাল গোল দাগ।",
    "fromZoom": 1.0,
    "zoom": 1.04,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s35",
    "start": 93.25,
    "end": 96.4,
    "bg": "abbas_room_calendar_wall",
    "trunkOpen": true,
    "darkVignette": true,
    "sfx": [
      {
        "file": "trunk_creak.wav",
        "at": 95.3,
        "volume": 0.34
      }
    ],
    "chars": [
      {
        "key": "jahid",
        "x": 470,
        "bottom": 765,
        "expr": "worried",
        "pose": "stand",
        "facing": "left"
      }
    ],
    "popups": [
      {
        "kind": "items",
        "text": "চৌকির নিচে টিনের ট্রাঙ্ক",
        "start": 93.6,
        "end": 96.4
      }
    ],
    "note": "চৌকির নিচে একটা টিনের ট্রাঙ্ক। খুইলা দেখি...",
    "fromZoom": 1.0,
    "zoom": 1.01,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s36",
    "start": 96.4,
    "end": 99.4,
    "bg": "abbas_room_calendar_wall",
    "trunkOpen": true,
    "darkVignette": true,
    "sfx": [
      {
        "file": "paper_flip.wav",
        "at": 96.8,
        "volume": 0.28
      }
    ],
    "chars": [
      {
        "key": "jahid",
        "x": 470,
        "bottom": 765,
        "expr": "worried",
        "pose": "hold_calendar",
        "facing": "left"
      }
    ],
    "popups": [
      {
        "kind": "items",
        "text": "ভাঁজ করা পুরানা ক্যালেন্ডার",
        "start": 96.9,
        "end": 99.4
      }
    ],
    "note": "ভাঁজ করা পুরানা ক্যালেন্ডার।",
    "fromZoom": 1.01,
    "zoom": 1.02,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s37",
    "start": 99.4,
    "end": 102.9,
    "bg": "abbas_room_calendar_wall",
    "trunkOpen": true,
    "darkVignette": true,
    "chars": [
      {
        "key": "jahid",
        "x": 470,
        "bottom": 765,
        "expr": "sad",
        "pose": "hold_calendar",
        "facing": "left",
        "shadowFace": true
      }
    ],
    "popups": [
      {
        "kind": "year",
        "text": "১১টা + ১টা = ১২টা ক্যালেন্ডার",
        "start": 99.8,
        "end": 102.9
      }
    ],
    "note": "গুইনা দেখলাম, এগারোটা। দেয়ালেরটা নিয়া বারোটা।",
    "fromZoom": 1.02,
    "zoom": 1.03,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s38",
    "start": 102.9,
    "end": 106.4,
    "bg": "abbas_room_calendar_wall",
    "trunkOpen": true,
    "darkVignette": true,
    "chars": [
      {
        "key": "jahid",
        "x": 470,
        "bottom": 765,
        "expr": "sad",
        "pose": "hold_calendar",
        "facing": "left",
        "shadowFace": true,
        "tears": true
      }
    ],
    "popups": [
      {
        "kind": "items",
        "text": "সবগুলায় প্রতি মাসে তিনটি লাল দাগ",
        "start": 103.3,
        "end": 106.4
      }
    ],
    "note": "সবগুলায় একই। প্রতি মাসে তিনটা লাল দাগ।",
    "fromZoom": 1.03,
    "zoom": 1.04,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s39",
    "start": 106.4,
    "end": 109.6,
    "bg": "abbas_room_calendar_wall",
    "trunkOpen": true,
    "chars": [
      {
        "key": "jahid",
        "x": 355,
        "bottom": 765,
        "expr": "sad",
        "pose": "hold_calendar"
      },
      {
        "key": "kashem_chacha",
        "x": 535,
        "bottom": 765,
        "expr": "sad",
        "pose": "walk",
        "facing": "left",
        "walkFromX": 720,
        "walkToX": 535,
        "talkRanges": [
          [
            108.77,
            109.6
          ]
        ]
      }
    ],
    "bubbles": [
      {
        "text": "ওই দাগের দিনগুলায় তোমার আব্বা\nকাউরে কিছু কইত না, বাবা।",
        "y": 155,
        "speakerX": 465,
        "start": 108.77,
        "end": 109.6
      }
    ],
    "note": "কাশেম চাচা দরজায় দাঁড়াইয়া কইলেন...",
    "fromZoom": 1.04,
    "zoom": 1.05,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s40",
    "start": 109.6,
    "end": 113.0,
    "bg": "abbas_room_calendar_wall",
    "trunkOpen": true,
    "chars": [
      {
        "key": "jahid",
        "x": 355,
        "bottom": 765,
        "expr": "sad",
        "pose": "hold_calendar"
      },
      {
        "key": "kashem_chacha",
        "x": 535,
        "bottom": 765,
        "expr": "sad",
        "pose": "stand",
        "facing": "left",
        "talkRanges": [
          [
            109.6,
            113.0
          ]
        ]
      }
    ],
    "bubbles": [
      {
        "text": "ওই দাগের দিনগুলায় তোমার আব্বা\nকাউরে কিছু কইত না, বাবা।",
        "y": 155,
        "speakerX": 465,
        "start": 109.6,
        "end": 113.0
      }
    ],
    "note": "\"ওই দাগের দিনগুলায় তোমার আব্বা কাউরে কিছু কইত না, বাবা।\"",
    "fromZoom": 1.05,
    "zoom": 1.06,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s41",
    "start": 113.0,
    "end": 115.1,
    "bg": "abbas_room_calendar_wall",
    "sfx": [
      {
        "file": "whoosh.wav",
        "at": 113.05,
        "volume": 0.22
      }
    ],
    "chars": [
      {
        "key": "abba",
        "x": 360,
        "bottom": 780,
        "expr": "warm",
        "pose": "stand",
        "wearGlasses": true,
        "cleanPanjabi": true
      }
    ],
    "popups": [
      {
        "kind": "badge",
        "text": "সকাল • ধোয়া পাঞ্জাবি",
        "start": 113.25,
        "end": 115.1
      }
    ],
    "note": "সকালে ধোয়া পাঞ্জাবি পরত।",
    "fromZoom": 1.06,
    "zoom": 1.07,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s42",
    "start": 115.1,
    "end": 117.6,
    "bg": "village_bus_stand_afternoon",
    "sfx": [
      {
        "file": "morning_birds.wav",
        "at": 115.2,
        "volume": 0.2
      }
    ],
    "chars": [
      {
        "key": "abba",
        "x": 228,
        "bottom": 556,
        "scale": 0.78,
        "expr": "normal",
        "pose": "sit_bench",
        "wearGlasses": true,
        "cleanPanjabi": true
      }
    ],
    "popups": [
      {
        "kind": "clock",
        "text": "বিকাল • বাসস্ট্যান্ডে অপেক্ষা",
        "start": 115.4,
        "end": 117.6
      }
    ],
    "note": "বিকালে বাসস্ট্যান্ডে গিয়া বইসা থাকত।",
    "fromZoom": 1.0,
    "zoom": 1.025,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s43",
    "start": 117.6,
    "end": 120.0,
    "bg": "village_bus_stand_afternoon",
    "darkVignette": true,
    "sfx": [
      {
        "file": "footsteps.wav",
        "at": 118.0,
        "volume": 0.24
      }
    ],
    "chars": [
      {
        "key": "abba",
        "x": 265,
        "bottom": 788,
        "expr": "sad",
        "pose": "walk",
        "walkFromX": 225,
        "walkToX": 355,
        "wearGlasses": true,
        "cleanPanjabi": true,
        "shadowFace": true
      }
    ],
    "popups": [
      {
        "kind": "clock",
        "text": "সন্ধ্যা • খালি হাতে ফেরা",
        "start": 117.9,
        "end": 120.0
      }
    ],
    "note": "সন্ধ্যায় কিছু না কইয়া ফিরত।",
    "fromZoom": 1.025,
    "zoom": 1.05,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s44",
    "start": 120.0,
    "end": 122.4,
    "bg": "abbas_room_calendar_wall",
    "trunkOpen": true,
    "darkVignette": true,
    "chars": [
      {
        "key": "jahid",
        "x": 355,
        "bottom": 765,
        "expr": "sad",
        "pose": "hold_calendar",
        "shadowFace": true,
        "tears": true
      },
      {
        "key": "kashem_chacha",
        "x": 535,
        "bottom": 765,
        "expr": "sad",
        "pose": "stand",
        "facing": "left"
      }
    ],
    "note": "আমার গলা শুকাইয়া গেল।",
    "fromZoom": 1.0,
    "zoom": 1.025,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s45",
    "start": 122.4,
    "end": 125.85,
    "bg": "abbas_room_calendar_wall",
    "trunkOpen": true,
    "darkVignette": true,
    "chars": [
      {
        "key": "jahid",
        "x": 385,
        "bottom": 765,
        "expr": "sad",
        "pose": "hold_calendar",
        "facing": "left",
        "shadowFace": true,
        "tears": true
      },
      {
        "key": "kashem_chacha",
        "x": 545,
        "bottom": 765,
        "expr": "sad",
        "pose": "stand",
        "facing": "left"
      }
    ],
    "note": "আমি দেয়ালের ক্যালেন্ডারটার দিকে ফিরলাম। এই মাসের পাতা।",
    "fromZoom": 1.025,
    "zoom": 1.05,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s46",
    "start": 125.85,
    "end": 128.45,
    "bg": "calendar_closeup_detail",
    "darkVignette": true,
    "sfx": [
      {
        "file": "paper_flip.wav",
        "at": 126.05,
        "volume": 0.25
      }
    ],
    "chars": [],
    "popups": [
      {
        "kind": "badge",
        "text": "আইজের তারিখে লাল গোল দাগ",
        "start": 126.15,
        "end": 128.45
      }
    ],
    "note": "আইজের তারিখে গোল দাগ।",
    "fromZoom": 1.0,
    "zoom": 1.014,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s47",
    "start": 128.45,
    "end": 131.5,
    "bg": "calendar_closeup_detail",
    "calendarNoteVisible": true,
    "darkVignette": true,
    "chars": [],
    "note": "দাগের নিচে আব্বার কাঁপা হাতের লেখা।",
    "fromZoom": 1.014,
    "zoom": 1.028,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s48",
    "start": 131.5,
    "end": 133.9,
    "bg": "calendar_closeup_detail",
    "calendarNoteVisible": true,
    "darkVignette": true,
    "chars": [],
    "note": "একটাই লাইন। \"জাহিদ আইজ আসব...\"",
    "fromZoom": 1.028,
    "zoom": 1.042,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s49",
    "start": 133.9,
    "end": 136.12,
    "bg": "calendar_closeup_detail",
    "calendarNoteVisible": true,
    "darkVignette": true,
    "chars": [],
    "note": "\"...এইবার ঠিক আসব।\"",
    "fromZoom": 1.042,
    "zoom": 1.056,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s50",
    "start": 136.12,
    "end": 139.12,
    "bg": "calendar_closeup_detail",
    "calendarNoteVisible": true,
    "darkVignette": true,
    "chars": [],
    "ctaLines": [
      "আব্বা প্রতিটা লাল দাগের নিচে",
      "কী লেখছিলেন,",
      "পার্ট ২ এ জানবেন।"
    ],
    "note": "CTA (৩ সেকেন্ড): আব্বা প্রতিটা লাল দাগের নিচে কী লেখছিলেন, পার্ট ২ এ জানবেন।",
    "fromZoom": 1.056,
    "zoom": 1.07,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  }
];