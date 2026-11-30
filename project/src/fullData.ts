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

export interface IntroCardSpec {
  title: string;
  subtitle: string;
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
  introCard?: IntroCardSpec;
  bubbles?: TimedBubble[];
  popups?: PopupSpec[];
  ctaLines?: string[];
  sfx?: SfxCue[];
  trunkOpen?: boolean;
  calendarHeader?: string;
  calendarNoteLines?: string[];
  calendarNoteColor?: string;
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
    "id": "s00",
    "start": 0.0,
    "end": 1.5,
    "bg": "abbas_room_calendar_wall",
    "trunkOpen": true,
    "darkVignette": true,
    "chars": [
      {
        "key": "jahid",
        "x": 385,
        "bottom": 765,
        "expr": "sad",
        "pose": "head_down",
        "facing": "left"
      }
    ],
    "introCard": {
      "title": "দেয়ালের ক্যালেন্ডার • পর্ব ২",
      "subtitle": "পার্ট ওয়ানের লিংক কমেন্ট বক্সে"
    },
    "note": "১.৫ সেকেন্ডের ওপেনিং কার্ড: পার্ট ওয়ানের লিংক কমেন্ট বক্সে",
    "fromZoom": 1.0,
    "zoom": 1.025,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s01",
    "start": 1.5,
    "end": 4.54,
    "bg": "abbas_room_calendar_wall",
    "trunkOpen": true,
    "darkVignette": true,
    "sfx": [
      {
        "file": "trunk_creak.wav",
        "at": 1.82,
        "volume": 0.14
      }
    ],
    "chars": [
      {
        "key": "jahid",
        "x": 385,
        "bottom": 765,
        "expr": "worried",
        "pose": "hold_calendar",
        "facing": "left"
      }
    ],
    "popups": [
      {
        "kind": "items",
        "text": "সবচেয়ে পুরানা ক্যালেন্ডার",
        "start": 2.54,
        "end": 4.54
      }
    ],
    "note": "আমি ট্রাঙ্ক থিকা সবচেয়ে পুরানা ক্যালেন্ডারটা বাইর করলাম।",
    "fromZoom": 1.025,
    "zoom": 1.05,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s02",
    "start": 4.54,
    "end": 6.78,
    "bg": "calendar_closeup_detail",
    "darkVignette": true,
    "calendarHeader": "জানুয়ারি — প্রথম মাসের পাতা",
    "sfx": [
      {
        "file": "paper_flip.wav",
        "at": 5.26,
        "volume": 0.14
      }
    ],
    "chars": [],
    "popups": [
      {
        "kind": "badge",
        "text": "প্রথম মাসের পাতা",
        "start": 5.26,
        "end": 6.78
      }
    ],
    "note": "প্রথম মাসের পাতা।",
    "fromZoom": 1.0,
    "zoom": 1.025,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s03",
    "start": 6.78,
    "end": 9.9,
    "bg": "calendar_closeup_detail",
    "darkVignette": true,
    "calendarHeader": "জানুয়ারি — প্রথম মাসের পাতা",
    "calendarNoteLines": [
      "পেন্সিলে ছোট ছোট লেখা..."
    ],
    "calendarNoteColor": "#7a7066",
    "chars": [],
    "popups": [
      {
        "kind": "items",
        "text": "লাল গোল দাগের নিচে পেন্সিলে লেখা",
        "start": 6.9,
        "end": 9.9
      }
    ],
    "note": "লাল গোল দাগের নিচে পেন্সিলে ছোট ছোট অক্ষরে...",
    "fromZoom": 1.025,
    "zoom": 1.05,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s04",
    "start": 9.9,
    "end": 13.42,
    "bg": "abbas_glasses_closeup",
    "darkVignette": true,
    "chars": [],
    "popups": [
      {
        "kind": "badge",
        "text": "চশমা ছাড়া পড়া যায় না",
        "start": 11.3,
        "end": 13.42
      }
    ],
    "note": "ক্লোজ-আপ ইনসার্ট: পুরোনো ক্যালেন্ডার ও আব্বার চশমা — চশমা ছাড়া পড়া যায় না।",
    "fromZoom": 1.0,
    "zoom": 1.04,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s05",
    "start": 13.42,
    "end": 15.46,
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
        "wearGlasses": true
      }
    ],
    "popups": [
      {
        "kind": "items",
        "text": "আব্বার চশমাটা নিয়া পড়লাম",
        "start": 13.5,
        "end": 15.46
      }
    ],
    "note": "আব্বার চশমাটা নিয়া পড়লাম।",
    "fromZoom": 1.0,
    "zoom": 1.04,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s06",
    "start": 15.46,
    "end": 18.95,
    "bg": "rainy_dhaka_traffic_street",
    "darkVignette": true,
    "sfx": [
      {
        "file": "rain_ambient.wav",
        "at": 15.5,
        "volume": 0.09
      }
    ],
    "chars": [
      {
        "key": "jahid",
        "x": 355,
        "bottom": 780,
        "expr": "worried",
        "pose": "phone_ear",
        "facing": "right",
        "talkRanges": [
          [
            15.6,
            18.6
          ]
        ]
      }
    ],
    "popups": [
      {
        "kind": "items",
        "text": "“বৃষ্টি। রাস্তা খারাপ। ভালোই হইছে, না আইসা।”",
        "start": 15.65,
        "end": 18.95
      }
    ],
    "note": "বৃষ্টি। রাস্তা খারাপ। ভালোই হইছে, না আইসা।",
    "fromZoom": 1.0,
    "zoom": 1.04,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s07",
    "start": 18.95,
    "end": 22.26,
    "bg": "telecom_office_desk",
    "darkVignette": false,
    "sfx": [
      {
        "file": "paper_flip.wav",
        "at": 19.38,
        "volume": 0.12
      }
    ],
    "chars": [
      {
        "key": "jahid",
        "x": 325,
        "bottom": 765,
        "expr": "worried",
        "pose": "phone_ear",
        "facing": "right",
        "talkRanges": [
          [
            20.85,
            22.15
          ]
        ]
      }
    ],
    "popups": [
      {
        "kind": "badge",
        "text": "পরের দাগ: “অফিসে কাজ।”",
        "start": 20.3,
        "end": 22.26
      }
    ],
    "note": "পরের দাগের নিচে লেখা, অফিসে কাজ।",
    "fromZoom": 1.0,
    "zoom": 1.04,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s08",
    "start": 22.26,
    "end": 24.34,
    "bg": "rainy_dhaka_traffic_street",
    "darkVignette": true,
    "sfx": [
      {
        "file": "bus_hum.wav",
        "at": 22.4,
        "volume": 0.08
      }
    ],
    "chars": [
      {
        "key": "jahid",
        "x": 355,
        "bottom": 780,
        "expr": "upset",
        "pose": "phone_ear",
        "facing": "right",
        "talkRanges": [
          [
            23.2,
            24.2
          ]
        ]
      }
    ],
    "popups": [
      {
        "kind": "badge",
        "text": "“জ্যাম।”",
        "start": 23.2,
        "end": 24.34
      }
    ],
    "note": "তার পরেরটায়, জ্যাম।",
    "fromZoom": 1.0,
    "zoom": 1.04,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s09",
    "start": 24.34,
    "end": 26.1,
    "bg": "uttara_flat_living",
    "darkVignette": false,
    "chars": [
      {
        "key": "jahid",
        "x": 255,
        "bottom": 775,
        "expr": "worried",
        "pose": "phone_ear",
        "facing": "right",
        "talkRanges": [
          [
            24.4,
            25.95
          ]
        ]
      },
      {
        "key": "rumi",
        "x": 475,
        "bottom": 775,
        "expr": "upset",
        "pose": "head_down",
        "facing": "left"
      }
    ],
    "popups": [
      {
        "kind": "badge",
        "text": "“রুমির শরীর খারাপ।”",
        "start": 24.45,
        "end": 26.1
      }
    ],
    "note": "রুমির শরীর খারাপ।",
    "fromZoom": 1.0,
    "zoom": 1.04,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s10",
    "start": 26.1,
    "end": 27.65,
    "bg": "telecom_office_desk",
    "darkVignette": false,
    "chars": [
      {
        "key": "jahid",
        "x": 325,
        "bottom": 765,
        "expr": "upset",
        "pose": "head_down",
        "facing": "right"
      }
    ],
    "popups": [
      {
        "kind": "badge",
        "text": "“বস ছুটি দেয় নাই।”",
        "start": 26.2,
        "end": 27.65
      }
    ],
    "note": "বস ছুটি দেয় নাই।",
    "fromZoom": 1.0,
    "zoom": 1.04,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s11",
    "start": 27.65,
    "end": 31.05,
    "bg": "calendar_closeup_detail",
    "darkVignette": true,
    "calendarHeader": "পুরানা ক্যালেন্ডার — আব্বার নোট",
    "calendarNoteLines": [
      "অফিসে কাজ। — ঠিক আছে।",
      "বৃষ্টি, রাস্তা খারাপ। — ঠিক আছে।"
    ],
    "calendarNoteColor": "#4a433d",
    "chars": [],
    "popups": [
      {
        "kind": "items",
        "text": "প্রতিটা দাগের নিচে আমার বলা কারণ",
        "start": 27.85,
        "end": 31.05
      }
    ],
    "note": "প্রতিটা দাগের নিচে আমার বলা একটা কইরা কারণ।",
    "fromZoom": 1.0,
    "zoom": 1.025,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s12",
    "start": 31.05,
    "end": 34.55,
    "bg": "calendar_closeup_detail",
    "darkVignette": true,
    "calendarHeader": "পুরানা ক্যালেন্ডার — আব্বার নোট",
    "calendarNoteLines": [
      "“ঠিক আছে।”"
    ],
    "calendarNoteColor": "#6e2922",
    "chars": [],
    "popups": [
      {
        "kind": "year",
        "text": "কারণের পরে একই শব্দ: “ঠিক আছে।”",
        "start": 32.4,
        "end": 34.55
      }
    ],
    "note": "আর কারণের পরে একই দুইটা শব্দ। ঠিক আছে।",
    "fromZoom": 1.025,
    "zoom": 1.05,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s13",
    "start": 34.55,
    "end": 37.99,
    "bg": "uttara_flat_living",
    "darkVignette": false,
    "sfx": [
      {
        "file": "whoosh.wav",
        "at": 34.65,
        "volume": 0.11
      }
    ],
    "chars": [
      {
        "key": "jahid",
        "x": 345,
        "bottom": 775,
        "expr": "normal",
        "pose": "phone_ear",
        "facing": "right",
        "walkFromX": 315,
        "walkToX": 350
      }
    ],
    "note": "আমার মনে পড়ল। প্রতিবার ফোন রাখার আগে আমি কইতাম...",
    "fromZoom": 1.0,
    "zoom": 1.017,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s14",
    "start": 37.99,
    "end": 40.8,
    "bg": "uttara_flat_living",
    "darkVignette": false,
    "chars": [
      {
        "key": "jahid",
        "x": 350,
        "bottom": 775,
        "expr": "warm",
        "pose": "phone_ear",
        "facing": "right",
        "talkRanges": [
          [
            38.65,
            40.75
          ]
        ]
      }
    ],
    "bubbles": [
      {
        "text": "আব্বা, এই শুক্রবার আসমু।",
        "y": 155,
        "speakerX": 350,
        "start": 38.65,
        "end": 40.75
      }
    ],
    "note": "আব্বা, এই শুক্রবার আসমু।",
    "fromZoom": 1.017,
    "zoom": 1.033,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s15",
    "start": 40.8,
    "end": 42.8,
    "bg": "uttara_flat_living",
    "darkVignette": true,
    "chars": [
      {
        "key": "jahid",
        "x": 350,
        "bottom": 775,
        "expr": "normal",
        "pose": "walk",
        "walkFromX": 350,
        "walkToX": 385,
        "facing": "right"
      }
    ],
    "popups": [
      {
        "kind": "badge",
        "text": "কথার কথা • অভ্যাস",
        "start": 40.9,
        "end": 42.8
      }
    ],
    "note": "কথার কথা। অভ্যাস।",
    "fromZoom": 1.033,
    "zoom": 1.05,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s16",
    "start": 42.8,
    "end": 46.25,
    "bg": "abbas_room_calendar_wall",
    "trunkOpen": false,
    "darkVignette": false,
    "sfx": [
      {
        "file": "pen_write.wav",
        "at": 44.3,
        "volume": 0.14
      }
    ],
    "chars": [
      {
        "key": "abba",
        "x": 455,
        "bottom": 765,
        "expr": "warm",
        "pose": "point_wall",
        "facing": "left",
        "wearGlasses": true
      }
    ],
    "popups": [
      {
        "kind": "items",
        "text": "প্রতিবার তারিখে লাল গোল দাগ",
        "start": 44.0,
        "end": 46.25
      }
    ],
    "note": "আর প্রতিবার আব্বা একটা তারিখে লাল গোল দাগ দিছেন।",
    "fromZoom": 1.0,
    "zoom": 1.025,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s17",
    "start": 46.25,
    "end": 48.5,
    "bg": "abbas_room_calendar_wall",
    "trunkOpen": false,
    "darkVignette": true,
    "chars": [
      {
        "key": "abba",
        "x": 430,
        "bottom": 765,
        "expr": "sad",
        "pose": "head_down",
        "facing": "left",
        "wearGlasses": true
      }
    ],
    "note": "আমারে কোনোদিন কন নাই।",
    "fromZoom": 1.025,
    "zoom": 1.05,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s18",
    "start": 48.5,
    "end": 51.95,
    "bg": "calendar_closeup_detail",
    "darkVignette": true,
    "calendarHeader": "ডিসেম্বর — বছরের শেষ পাতা",
    "calendarNoteLines": [
      "পেন্সিলে লেখা হিসাব..."
    ],
    "calendarNoteColor": "#4a433d",
    "sfx": [
      {
        "file": "paper_flip.wav",
        "at": 48.65,
        "volume": 0.13
      }
    ],
    "chars": [],
    "popups": [
      {
        "kind": "badge",
        "text": "ডিসেম্বরের পাতায় পেন্সিলে হিসাব",
        "start": 49.3,
        "end": 51.95
      }
    ],
    "note": "প্রতিটা ক্যালেন্ডারের ডিসেম্বরের পাতায় পেন্সিলে একটা হিসাব।",
    "fromZoom": 1.0,
    "zoom": 1.017,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s19",
    "start": 51.95,
    "end": 55.45,
    "bg": "calendar_closeup_detail",
    "darkVignette": true,
    "calendarHeader": "ডিসেম্বর — বছরের শেষ পাতা",
    "calendarNoteLines": [
      "এই বছর ৩৬ বার কইছে।",
      "২ বার আসছে, ঈদে।"
    ],
    "calendarNoteColor": "#59201b",
    "chars": [],
    "popups": [
      {
        "kind": "year",
        "text": "৩৬ বার কইছে • ২ বার আসছে (ঈদে)",
        "start": 52.9,
        "end": 55.45
      }
    ],
    "note": "এই বছর ৩৬ বার কইছে। দুইবার আসছে, ঈদে।",
    "fromZoom": 1.017,
    "zoom": 1.033,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s20",
    "start": 55.45,
    "end": 58.25,
    "bg": "calendar_closeup_detail",
    "darkVignette": true,
    "calendarHeader": "ডিসেম্বর — বছরের শেষ পাতা",
    "calendarNoteLines": [
      "ব্যস্ত মানুষ।",
      "ঠিক আছে।"
    ],
    "calendarNoteColor": "#59201b",
    "chars": [],
    "popups": [
      {
        "kind": "items",
        "text": "“ব্যস্ত মানুষ। ঠিক আছে।”",
        "start": 56.35,
        "end": 58.25
      }
    ],
    "note": "ব্যস্ত মানুষ। ঠিক আছে।",
    "fromZoom": 1.033,
    "zoom": 1.05,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s21",
    "start": 58.25,
    "end": 61.65,
    "bg": "abbas_room_calendar_wall",
    "trunkOpen": true,
    "darkVignette": true,
    "chars": [
      {
        "key": "jahid",
        "x": 385,
        "bottom": 765,
        "expr": "sad",
        "pose": "wipe_eyes",
        "facing": "left",
        "wearGlasses": true,
        "shadowFace": true,
        "tears": true
      }
    ],
    "popups": [
      {
        "kind": "year",
        "text": "১১ বছরের ১১টা পাতায় একই হিসাব",
        "start": 58.4,
        "end": 61.65
      }
    ],
    "note": "১১ বছরের ১১টা পাতায় একই হিসাব — চোখ মুছছে জাহিদ।",
    "fromZoom": 1.0,
    "zoom": 1.04,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s22",
    "start": 61.65,
    "end": 63.95,
    "bg": "calendar_closeup_detail",
    "darkVignette": true,
    "calendarHeader": "১১ বছর × ৩৬ বার",
    "calendarNoteLines": [
      "একই সংখ্যা: ৩৬"
    ],
    "calendarNoteColor": "#a81c1c",
    "chars": [],
    "popups": [
      {
        "kind": "year",
        "text": "একই সংখ্যা: ৩৬",
        "start": 61.85,
        "end": 63.95
      }
    ],
    "note": "একই সংখ্যা। ৩৬।",
    "fromZoom": 1.0,
    "zoom": 1.04,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s23",
    "start": 63.95,
    "end": 66.62,
    "bg": "abbas_room_calendar_wall",
    "trunkOpen": true,
    "darkVignette": true,
    "chars": [
      {
        "key": "jahid",
        "x": 385,
        "bottom": 765,
        "expr": "sad",
        "pose": "sit_floor",
        "facing": "left",
        "shadowFace": true,
        "tears": true
      }
    ],
    "note": "আমি মাটিতে বইসা পড়লাম (ডোম-বেস sit_floor + টপটপ অশ্রু)।",
    "fromZoom": 1.0,
    "zoom": 1.017,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s24",
    "start": 66.62,
    "end": 69.75,
    "bg": "abbas_room_calendar_wall",
    "trunkOpen": true,
    "darkVignette": true,
    "chars": [
      {
        "key": "jahid",
        "x": 355,
        "bottom": 765,
        "expr": "sad",
        "pose": "sit_floor",
        "facing": "right",
        "shadowFace": true,
        "tears": true
      },
      {
        "key": "kashem_chacha",
        "x": 535,
        "bottom": 765,
        "expr": "sad",
        "pose": "stand",
        "facing": "left",
        "walkFromX": 565,
        "walkToX": 535,
        "talkRanges": [
          [
            68.46,
            69.75
          ]
        ]
      }
    ],
    "bubbles": [
      {
        "text": "বাবা, কাল সন্ধ্যায় তোমার আব্বা\nআমারে ডাকছিলেন।",
        "y": 155,
        "speakerX": 465,
        "start": 68.46,
        "end": 69.75
      }
    ],
    "note": "কাশেম চাচা পাশে এসে আস্তে কইলেন...",
    "fromZoom": 1.017,
    "zoom": 1.033,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s25",
    "start": 69.75,
    "end": 71.9,
    "bg": "abbas_room_calendar_wall",
    "trunkOpen": true,
    "darkVignette": true,
    "chars": [
      {
        "key": "jahid",
        "x": 355,
        "bottom": 765,
        "expr": "sad",
        "pose": "sit_floor",
        "facing": "right",
        "shadowFace": true,
        "tears": true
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
            69.75,
            71.5
          ]
        ]
      }
    ],
    "bubbles": [
      {
        "text": "বাবা, কাল সন্ধ্যায় তোমার আব্বা\nআমারে ডাকছিলেন।",
        "y": 155,
        "speakerX": 465,
        "start": 69.75,
        "end": 71.5
      }
    ],
    "note": "...তোমার আব্বা আমারে ডাকছিলেন।",
    "fromZoom": 1.033,
    "zoom": 1.05,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s26",
    "start": 71.9,
    "end": 75.18,
    "bg": "jahids_prepared_room_clean",
    "darkVignette": false,
    "sfx": [
      {
        "file": "whoosh.wav",
        "at": 71.95,
        "volume": 0.11
      }
    ],
    "chars": [
      {
        "key": "abba",
        "x": 455,
        "bottom": 755,
        "expr": "happy",
        "pose": "walk",
        "walkFromX": 490,
        "walkToX": 455,
        "facing": "left",
        "wearGlasses": true,
        "cleanPanjabi": true,
        "talkRanges": [
          [
            72.14,
            75.1
          ]
        ]
      }
    ],
    "bubbles": [
      {
        "text": "জাহিদ কাল আসব।\nঘরটা ঝাড়ু দিয়া রাখি।",
        "y": 150,
        "speakerX": 445,
        "start": 72.14,
        "end": 75.1
      }
    ],
    "note": "কইলেন, জাহিদ কাল আসব। ঘরটা ঝাড়ু দিয়া রাখি।",
    "fromZoom": 1.0,
    "zoom": 1.017,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s27",
    "start": 75.18,
    "end": 77.71,
    "bg": "jahids_prepared_room_clean",
    "darkVignette": false,
    "chars": [
      {
        "key": "jahid",
        "x": 515,
        "bottom": 760,
        "expr": "sad",
        "pose": "walk",
        "walkFromX": 545,
        "walkToX": 510,
        "facing": "left",
        "tears": true
      }
    ],
    "popups": [
      {
        "kind": "items",
        "text": "ঘরের মেঝে ঝকঝক করতেছিল",
        "start": 75.35,
        "end": 77.71
      }
    ],
    "note": "ঘরের মেঝে ঝকঝক করতেছিল।",
    "fromZoom": 1.017,
    "zoom": 1.033,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s28",
    "start": 77.71,
    "end": 80.04,
    "bg": "jahids_prepared_room_clean",
    "darkVignette": false,
    "chars": [
      {
        "key": "jahid",
        "x": 510,
        "bottom": 760,
        "expr": "sad",
        "pose": "wipe_eyes",
        "facing": "left",
        "tears": true
      }
    ],
    "popups": [
      {
        "kind": "items",
        "text": "পুরানা বিছানায় নতুন চাদর",
        "start": 77.9,
        "end": 80.04
      }
    ],
    "note": "আমার পুরানা বিছানায় নতুন চাদর।",
    "fromZoom": 1.033,
    "zoom": 1.05,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s29",
    "start": 80.04,
    "end": 83.5,
    "bg": "madur_plates_glasses_closeup",
    "darkVignette": true,
    "chars": [],
    "popups": [
      {
        "kind": "items",
        "text": "মাদুরে ২টা থালা • পাশে ২টা গ্লাস",
        "start": 80.3,
        "end": 83.5
      }
    ],
    "note": "ক্লোজ-আপ ইনসার্ট: মাদুরে দুইটা থালা উল্টাইয়া রাখা। পাশে দুইটা গ্লাস।",
    "fromZoom": 1.0,
    "zoom": 1.04,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s30",
    "start": 83.5,
    "end": 85.96,
    "bg": "abbas_room_calendar_wall",
    "trunkOpen": true,
    "nightTint": true,
    "darkVignette": true,
    "sfx": [
      {
        "file": "night_crickets.wav",
        "at": 83.55,
        "volume": 0.08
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
        "text": "আব্বা এক রাত আগে চইলা গেলেন",
        "start": 83.85,
        "end": 85.96
      }
    ],
    "note": "আব্বা এক রাত আগে চইলা গেলেন।",
    "fromZoom": 1.0,
    "zoom": 1.017,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s31",
    "start": 85.96,
    "end": 88.12,
    "bg": "abbas_room_calendar_wall",
    "trunkOpen": true,
    "darkVignette": true,
    "chars": [
      {
        "key": "jahid",
        "x": 385,
        "bottom": 765,
        "expr": "sad",
        "pose": "sit_floor",
        "facing": "left",
        "shadowFace": true,
        "tears": true
      }
    ],
    "popups": [
      {
        "kind": "clock",
        "text": "আমি আইলাম এক রাত দেরিতে",
        "start": 86.2,
        "end": 88.12
      }
    ],
    "note": "আমি আইলাম এক রাত দেরিতে।",
    "fromZoom": 1.017,
    "zoom": 1.033,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s32",
    "start": 88.12,
    "end": 90.35,
    "bg": "abbas_room_calendar_wall",
    "trunkOpen": true,
    "darkVignette": true,
    "chars": [
      {
        "key": "jahid",
        "x": 385,
        "bottom": 765,
        "expr": "sad",
        "pose": "wipe_eyes",
        "facing": "left",
        "shadowFace": true,
        "tears": true
      }
    ],
    "note": "এইবার সত্যিই আসছিলাম।",
    "fromZoom": 1.033,
    "zoom": 1.05,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s33",
    "start": 90.35,
    "end": 93.15,
    "bg": "village_courtyard_janaza",
    "darkVignette": true,
    "sfx": [
      {
        "file": "crowd_murmur.wav",
        "at": 90.4,
        "volume": 0.08
      }
    ],
    "chars": [
      {
        "key": "villager1",
        "x": 150,
        "bottom": 700,
        "scale": 0.88,
        "expr": "sad",
        "pose": "head_down",
        "facing": "right"
      },
      {
        "key": "villager3",
        "x": 235,
        "bottom": 692,
        "scale": 0.86,
        "expr": "sad",
        "pose": "head_down",
        "facing": "right"
      },
      {
        "key": "jahid",
        "x": 325,
        "bottom": 706,
        "scale": 0.92,
        "expr": "sad",
        "pose": "wipe_eyes",
        "facing": "right",
        "shadowFace": true,
        "tears": true
      },
      {
        "key": "kashem_chacha",
        "x": 420,
        "bottom": 704,
        "scale": 0.9,
        "expr": "sad",
        "pose": "head_down",
        "facing": "left"
      },
      {
        "key": "villager4",
        "x": 505,
        "bottom": 694,
        "scale": 0.86,
        "expr": "sad",
        "pose": "head_down",
        "facing": "left"
      },
      {
        "key": "villager2",
        "x": 580,
        "bottom": 700,
        "scale": 0.88,
        "expr": "sad",
        "pose": "head_down",
        "facing": "left"
      }
    ],
    "note": "আইকনিক দৃশ্য: উঠানে সাদা কাফন ও খাটিয়ায় আব্বার জানাজা, চারপাশে জাহিদ, কাশেম চাচা ও গ্রামবাসী।",
    "fromZoom": 1.0,
    "zoom": 1.04,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s34",
    "start": 93.15,
    "end": 95.7,
    "bg": "abbas_room_calendar_wall",
    "trunkOpen": true,
    "darkVignette": true,
    "sfx": [
      {
        "file": "footsteps.wav",
        "at": 93.25,
        "volume": 0.13
      }
    ],
    "chars": [
      {
        "key": "jahid",
        "x": 455,
        "bottom": 765,
        "expr": "sad",
        "pose": "point_wall",
        "facing": "left",
        "shadowFace": true
      }
    ],
    "popups": [
      {
        "kind": "items",
        "text": "১২ নাম্বার ক্যালেন্ডারটা নামাইলাম",
        "start": 94.6,
        "end": 95.7
      }
    ],
    "note": "দাফনের পর আমি আব্বার ঘর থিকা ১২ নাম্বার ক্যালেন্ডারটা...",
    "fromZoom": 1.0,
    "zoom": 1.04,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s35",
    "start": 95.7,
    "end": 98.25,
    "bg": "calendar_closeup_detail",
    "darkVignette": true,
    "calendarHeader": "১২ নাম্বার ক্যালেন্ডার — শেষ দাগ",
    "sfx": [
      {
        "file": "paper_flip.wav",
        "at": 95.9,
        "volume": 0.13
      }
    ],
    "chars": [],
    "note": "...নামাইলাম। শেষ দাগের নিচে...",
    "fromZoom": 1.0,
    "zoom": 1.025,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s36",
    "start": 98.25,
    "end": 101.05,
    "bg": "calendar_closeup_detail",
    "darkVignette": true,
    "calendarHeader": "১২ নাম্বার ক্যালেন্ডার — শেষ দাগ",
    "calendarNoteLines": [
      "“আইছি, আব্বা।”"
    ],
    "calendarNoteColor": "#1e3a5f",
    "sfx": [
      {
        "file": "pen_write.wav",
        "at": 98.6,
        "volume": 0.15
      }
    ],
    "chars": [],
    "popups": [
      {
        "kind": "year",
        "text": "আমার কলমে লিখলাম: “আইছি, আব্বা।”",
        "start": 99.0,
        "end": 101.05
      }
    ],
    "note": "আমার কলমে লিখলাম, আইছি আব্বা।",
    "fromZoom": 1.025,
    "zoom": 1.05,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s37",
    "start": 101.05,
    "end": 103.55,
    "bg": "village_friday_path_mosque",
    "darkVignette": false,
    "sfx": [
      {
        "file": "morning_birds.wav",
        "at": 101.2,
        "volume": 0.09
      },
      {
        "file": "footsteps.wav",
        "at": 101.4,
        "volume": 0.12
      }
    ],
    "chars": [
      {
        "key": "jahid",
        "x": 360,
        "bottom": 770,
        "expr": "sad",
        "pose": "walk",
        "walkFromX": 295,
        "walkToX": 380,
        "facing": "right"
      }
    ],
    "popups": [
      {
        "kind": "badge",
        "text": "এখন প্রতি শুক্রবার আসি",
        "start": 101.35,
        "end": 103.55
      }
    ],
    "note": "এখন প্রতি শুক্রবার আসি।",
    "fromZoom": 1.0,
    "zoom": 1.025,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s38",
    "start": 103.55,
    "end": 105.85,
    "bg": "village_friday_path_mosque",
    "darkVignette": true,
    "chars": [
      {
        "key": "jahid",
        "x": 380,
        "bottom": 770,
        "expr": "sad",
        "pose": "wipe_eyes",
        "facing": "right",
        "shadowFace": true,
        "tears": true
      }
    ],
    "popups": [
      {
        "kind": "items",
        "text": "দাগ দেওয়ার মানুষটা আর নাই",
        "start": 103.65,
        "end": 105.85
      }
    ],
    "note": "দাগ দেওয়ার মানুষটা আর নাই।",
    "fromZoom": 1.025,
    "zoom": 1.05,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s39",
    "start": 105.85,
    "end": 109.1,
    "bg": "mymensingh_village_home_courtyard",
    "darkVignette": false,
    "sfx": [
      {
        "file": "morning_birds.wav",
        "at": 105.95,
        "volume": 0.08
      }
    ],
    "chars": [
      {
        "key": "abba",
        "x": 360,
        "bottom": 745,
        "expr": "warm",
        "pose": "walk",
        "walkFromX": 345,
        "walkToX": 370,
        "wearGlasses": true
      }
    ],
    "popups": [
      {
        "kind": "badge",
        "text": "সময় থাকতে তাদের সময় দিন",
        "start": 107.15,
        "end": 109.1
      }
    ],
    "note": "আপনার সেই মানুষটা আছে তো? সময় থাকতে তাদের সময় দিন (উঠানে হাঁস-মুরগি ও পাখি)।",
    "fromZoom": 1.0,
    "zoom": 1.025,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s40",
    "start": 109.1,
    "end": 112.05,
    "bg": "mymensingh_village_home_courtyard",
    "darkVignette": true,
    "chars": [
      {
        "key": "abba",
        "x": 370,
        "bottom": 745,
        "expr": "sad",
        "pose": "head_down",
        "wearGlasses": true,
        "shadowFace": true
      }
    ],
    "note": "একদিন হঠাৎ করে চলে যাবে...",
    "fromZoom": 1.025,
    "zoom": 1.05,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s41",
    "start": 112.05,
    "end": 114.78,
    "bg": "abbas_room_calendar_wall",
    "trunkOpen": false,
    "darkVignette": true,
    "chars": [
      {
        "key": "jahid",
        "x": 455,
        "bottom": 765,
        "expr": "sad",
        "pose": "head_down",
        "facing": "left",
        "shadowFace": true,
        "tears": true
      }
    ],
    "popups": [
      {
        "kind": "items",
        "text": "তখন আর আফসোস ছাড়া কিছুই করার থাকবে না",
        "start": 112.35,
        "end": 114.78
      }
    ],
    "note": "...কিন্তু তখন আর আফসোস ছাড়া কিছুই করতে পারবেন না।",
    "fromZoom": 1.0,
    "zoom": 1.04,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  },
  {
    "id": "s42",
    "start": 114.78,
    "end": 118.0,
    "bg": "village_friday_path_mosque",
    "darkVignette": true,
    "chars": [
      {
        "key": "abba",
        "x": 360,
        "bottom": 760,
        "expr": "warm",
        "pose": "stand",
        "wearGlasses": true
      }
    ],
    "ctaLines": [
      "আপনার বাবা কি",
      "আপনার জন্য অপেক্ষা করে?",
      "কমেন্টে জানাবেন"
    ],
    "note": "শেষ প্রশ্ন (CTA): আপনার বাবা কি আপনার জন্য অপেক্ষা করে?",
    "fromZoom": 1.0,
    "zoom": 1.04,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475
  }
];
