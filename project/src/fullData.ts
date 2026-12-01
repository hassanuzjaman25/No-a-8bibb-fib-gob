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
  lookX?: number;
}

export interface FullShot {
  id: string;
  start: number;
  end: number;
  bg: string;
  chars: CharPlacement[];
  bubbles?: TimedBubble[];
  popups?: PopupSpec[];
  sfx?: SfxCue[];
  afternoonTint?: boolean;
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
    "end": 3.76,
    "bg": "firti_courtyard_panoramic",
    "darkVignette": false,
    "sfx": [
      {
        "file": "morning_birds.wav",
        "at": 0.15,
        "volume": 0.08
      }
    ],
    "chars": [
      {
        "key": "mizan",
        "x": 445,
        "bottom": 765,
        "expr": "normal",
        "pose": "hold_tea",
        "facing": "right",
        "lookX": 3.0
      },
      {
        "key": "abba",
        "x": 635,
        "bottom": 765,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      }
    ],
    "fromZoom": 1.0,
    "zoom": 1.08,
    "fromFocusX": 540,
    "focusX": 565,
    "fromFocusY": 475,
    "focusY": 495,
    "note": "প্রতিদিন সকালে উঠানে আব্বার একটাই প্রশ্ন"
  },
  {
    "id": "s02",
    "start": 3.76,
    "end": 5.35,
    "bg": "firti_courtyard_panoramic",
    "darkVignette": false,
    "chars": [
      {
        "key": "mizan",
        "x": 445,
        "bottom": 765,
        "expr": "worried",
        "pose": "hold_tea",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "abba",
        "x": 635,
        "bottom": 765,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5,
        "talkRanges": [
          [
            3.76,
            5.2
          ]
        ]
      }
    ],
    "bubbles": [
      {
        "text": "আর কয়দিন আছিস রে?",
        "y": 155,
        "speakerX": 630,
        "start": 3.8,
        "end": 5.25
      }
    ],
    "fromZoom": 1.08,
    "zoom": 1.2,
    "fromFocusX": 565,
    "focusX": 605,
    "fromFocusY": 495,
    "focusY": 525,
    "note": "আব্বার প্রশ্ন: আর কয়দিন আছিস রে?"
  },
  {
    "id": "s03",
    "start": 5.35,
    "end": 8.32,
    "bg": "firti_courtyard_panoramic",
    "darkVignette": true,
    "chars": [
      {
        "key": "mizan",
        "x": 445,
        "bottom": 765,
        "expr": "upset",
        "pose": "stand",
        "facing": "right",
        "shadowFace": true,
        "lookX": 3.0
      },
      {
        "key": "abba",
        "x": 635,
        "bottom": 765,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      }
    ],
    "popups": [
      {
        "kind": "items",
        "text": "মনে হইত, আব্বা তাড়াইতে চায়",
        "start": 6.45,
        "end": 8.28
      }
    ],
    "fromZoom": 1.2,
    "zoom": 1.18,
    "fromFocusX": 605,
    "focusX": 465,
    "fromFocusY": 525,
    "focusY": 520,
    "note": "মিজানের ভুল ধারণা: আব্বা তাড়াইতে চায়"
  },
  {
    "id": "s04",
    "start": 8.32,
    "end": 10.96,
    "bg": "firti_courtyard_panoramic",
    "darkVignette": false,
    "chars": [
      {
        "key": "mizan",
        "x": 445,
        "bottom": 765,
        "expr": "normal",
        "pose": "stand",
        "facing": "right"
      },
      {
        "key": "abba",
        "x": 635,
        "bottom": 765,
        "expr": "normal",
        "pose": "stand",
        "facing": "left"
      }
    ],
    "popups": [
      {
        "kind": "badge",
        "text": "মিজান • বয়স ৩৮ বছর",
        "start": 8.65,
        "end": 10.9
      }
    ],
    "fromZoom": 1.18,
    "zoom": 1.04,
    "fromFocusX": 465,
    "focusX": 540,
    "fromFocusY": 520,
    "focusY": 485,
    "note": "পরিচয়: মিজান, বয়স ৩৮"
  },
  {
    "id": "s05",
    "start": 10.96,
    "end": 14.72,
    "bg": "firti_saudi_airport_flashback",
    "darkVignette": false,
    "sfx": [
      {
        "file": "whoosh.wav",
        "at": 11.0,
        "volume": 0.11
      }
    ],
    "chars": [
      {
        "key": "mizan",
        "x": 370,
        "bottom": 765,
        "expr": "worried",
        "pose": "walk",
        "walkFromX": 290,
        "walkToX": 395,
        "facing": "right"
      }
    ],
    "popups": [
      {
        "kind": "money",
        "text": "৬ লাখ টাকা ঋণ • ৩ বছর সৌদি",
        "start": 11.2,
        "end": 14.65
      }
    ],
    "fromZoom": 1.0,
    "zoom": 1.08,
    "fromFocusX": 360,
    "focusX": 375,
    "fromFocusY": 475,
    "focusY": 475,
    "note": "সৌদি প্রবাস ফ্ল্যাশব্যাক: ৬ লাখ টাকা ঋণ"
  },
  {
    "id": "s06",
    "start": 14.72,
    "end": 17.12,
    "bg": "firti_courtyard_panoramic",
    "darkVignette": false,
    "sfx": [
      {
        "file": "footsteps.wav",
        "at": 14.85,
        "volume": 0.12
      }
    ],
    "chars": [
      {
        "key": "mizan",
        "x": 435,
        "bottom": 765,
        "expr": "warm",
        "pose": "walk",
        "walkFromX": 345,
        "walkToX": 435,
        "facing": "right"
      },
      {
        "key": "abba",
        "x": 625,
        "bottom": 765,
        "expr": "warm",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5
      },
      {
        "key": "shiuli",
        "x": 715,
        "bottom": 760,
        "expr": "warm",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5
      },
      {
        "key": "guest3",
        "x": 785,
        "bottom": 752,
        "scale": 0.92,
        "expr": "warm",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5
      }
    ],
    "popups": [
      {
        "kind": "year",
        "text": "২ মাসের ছুটিতে বাড়ি আসা",
        "start": 15.05,
        "end": 17.05
      }
    ],
    "fromZoom": 1.0,
    "zoom": 1.06,
    "fromFocusX": 560,
    "focusX": 560,
    "fromFocusY": 475,
    "focusY": 480,
    "note": "দুই মাসের ছুটিতে বাড়ি ফেরা"
  },
  {
    "id": "s07",
    "start": 17.12,
    "end": 19.6,
    "bg": "firti_courtyard_panoramic",
    "darkVignette": false,
    "chars": [
      {
        "key": "mizan",
        "x": 435,
        "bottom": 765,
        "expr": "warm",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.0
      },
      {
        "key": "abba",
        "x": 625,
        "bottom": 765,
        "expr": "warm",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      },
      {
        "key": "shiuli",
        "x": 715,
        "bottom": 760,
        "expr": "warm",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      },
      {
        "key": "guest3",
        "x": 785,
        "bottom": 752,
        "scale": 0.92,
        "expr": "warm",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      }
    ],
    "popups": [
      {
        "kind": "badge",
        "text": "আব্বা • বয়স ৭১ বছর",
        "start": 17.55,
        "end": 19.55
      }
    ],
    "fromZoom": 1.06,
    "zoom": 1.18,
    "fromFocusX": 560,
    "focusX": 625,
    "fromFocusY": 480,
    "focusY": 515,
    "note": "বাড়িতে আব্বা, বয়স ৭১"
  },
  {
    "id": "s08",
    "start": 19.6,
    "end": 23.04,
    "bg": "firti_courtyard_panoramic",
    "darkVignette": false,
    "chars": [
      {
        "key": "mizan",
        "x": 435,
        "bottom": 765,
        "expr": "warm",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.0
      },
      {
        "key": "abba",
        "x": 625,
        "bottom": 765,
        "expr": "warm",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      },
      {
        "key": "shiuli",
        "x": 715,
        "bottom": 760,
        "expr": "warm",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      },
      {
        "key": "guest3",
        "x": 785,
        "bottom": 752,
        "scale": 0.92,
        "expr": "warm",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      }
    ],
    "popups": [
      {
        "kind": "badge",
        "text": "বউ শিউলি • ছেলে ফারদিন (৭)",
        "start": 19.85,
        "end": 22.95
      }
    ],
    "fromZoom": 1.18,
    "zoom": 1.16,
    "fromFocusX": 625,
    "focusX": 695,
    "fromFocusY": 515,
    "focusY": 510,
    "note": "বউ শিউলি ও ছেলে ফারদিন"
  },
  {
    "id": "s09",
    "start": 23.04,
    "end": 25.01,
    "bg": "firti_courtyard_panoramic",
    "darkVignette": true,
    "chars": [
      {
        "key": "mizan",
        "x": 435,
        "bottom": 765,
        "expr": "sad",
        "pose": "stand",
        "facing": "right"
      },
      {
        "key": "abba",
        "x": 625,
        "bottom": 765,
        "expr": "sad",
        "pose": "head_down",
        "facing": "left"
      },
      {
        "key": "shiuli",
        "x": 715,
        "bottom": 760,
        "expr": "upset",
        "pose": "stand",
        "facing": "left"
      },
      {
        "key": "guest3",
        "x": 785,
        "bottom": 752,
        "scale": 0.92,
        "expr": "sad",
        "pose": "stand",
        "facing": "left"
      }
    ],
    "popups": [
      {
        "kind": "clock",
        "text": "আম্মা মারা গেছেন ৮ বছর আগে",
        "start": 23.25,
        "end": 24.98
      }
    ],
    "fromZoom": 1.16,
    "zoom": 1.04,
    "fromFocusX": 695,
    "focusX": 585,
    "fromFocusY": 510,
    "focusY": 485,
    "note": "আম্মা মারা গেছেন আট বছর আগে"
  },
  {
    "id": "s10",
    "start": 25.01,
    "end": 28.37,
    "bg": "firti_courtyard_panoramic",
    "darkVignette": false,
    "sfx": [
      {
        "file": "morning_birds.wav",
        "at": 25.1,
        "volume": 0.08
      }
    ],
    "chars": [
      {
        "key": "mizan",
        "x": 450,
        "bottom": 765,
        "expr": "warm",
        "pose": "hold_tea",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "abba",
        "x": 635,
        "bottom": 765,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5
      }
    ],
    "popups": [
      {
        "kind": "badge",
        "text": "প্রথম দিন সকাল",
        "start": 25.25,
        "end": 27.6
      }
    ],
    "fromZoom": 1.04,
    "zoom": 1.12,
    "fromFocusX": 585,
    "focusX": 555,
    "fromFocusY": 485,
    "focusY": 500,
    "note": "প্রথম দিন সকালে চা খেতে খেতে"
  },
  {
    "id": "s11",
    "start": 28.37,
    "end": 30.61,
    "bg": "firti_courtyard_panoramic",
    "darkVignette": false,
    "chars": [
      {
        "key": "mizan",
        "x": 450,
        "bottom": 765,
        "expr": "warm",
        "pose": "hold_tea",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "abba",
        "x": 635,
        "bottom": 765,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5,
        "talkRanges": [
          [
            29.25,
            30.61
          ]
        ]
      }
    ],
    "bubbles": [
      {
        "text": "আর কয়দিন আছিস রে?",
        "y": 155,
        "speakerX": 630,
        "start": 29.15,
        "end": 30.6
      }
    ],
    "fromZoom": 1.12,
    "zoom": 1.22,
    "fromFocusX": 555,
    "focusX": 605,
    "fromFocusY": 500,
    "focusY": 525,
    "note": "প্রথম দিন আব্বার প্রশ্ন"
  },
  {
    "id": "s12",
    "start": 30.61,
    "end": 34.37,
    "bg": "firti_courtyard_panoramic",
    "darkVignette": false,
    "chars": [
      {
        "key": "mizan",
        "x": 450,
        "bottom": 765,
        "expr": "happy",
        "pose": "hold_tea",
        "facing": "right",
        "lookX": 3.5,
        "talkRanges": [
          [
            31.95,
            33.09
          ]
        ]
      },
      {
        "key": "abba",
        "x": 635,
        "bottom": 765,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5
      }
    ],
    "bubbles": [
      {
        "text": "ষাট দিন, আব্বা।",
        "y": 155,
        "speakerX": 450,
        "start": 31.85,
        "end": 33.25
      }
    ],
    "popups": [
      {
        "kind": "year",
        "text": "৬০ দিন",
        "start": 31.95,
        "end": 34.3
      }
    ],
    "fromZoom": 1.22,
    "zoom": 1.2,
    "fromFocusX": 605,
    "focusX": 475,
    "fromFocusY": 525,
    "focusY": 520,
    "note": "মিজানের উত্তর: ষাট দিন আব্বা"
  },
  {
    "id": "s13",
    "start": 34.37,
    "end": 36.85,
    "bg": "firti_courtyard_panoramic",
    "darkVignette": false,
    "chars": [
      {
        "key": "mizan",
        "x": 450,
        "bottom": 765,
        "expr": "normal",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "abba",
        "x": 635,
        "bottom": 765,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5,
        "talkRanges": [
          [
            35.85,
            36.75
          ]
        ]
      }
    ],
    "bubbles": [
      {
        "text": "আর কয়দিন?",
        "y": 155,
        "speakerX": 630,
        "start": 35.8,
        "end": 36.85
      }
    ],
    "fromZoom": 1.2,
    "zoom": 1.22,
    "fromFocusX": 475,
    "focusX": 605,
    "fromFocusY": 520,
    "focusY": 525,
    "note": "পরদিন আবার একই প্রশ্ন"
  },
  {
    "id": "s14",
    "start": 36.85,
    "end": 39.5,
    "bg": "firti_courtyard_panoramic",
    "darkVignette": false,
    "chars": [
      {
        "key": "mizan",
        "x": 450,
        "bottom": 765,
        "expr": "worried",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5,
        "talkRanges": [
          [
            38.05,
            38.95
          ]
        ]
      },
      {
        "key": "abba",
        "x": 635,
        "bottom": 765,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5
      }
    ],
    "popups": [
      {
        "kind": "year",
        "text": "৫৯ দিন",
        "start": 38.0,
        "end": 39.45
      }
    ],
    "fromZoom": 1.22,
    "zoom": 1.18,
    "fromFocusX": 605,
    "focusX": 475,
    "fromFocusY": 525,
    "focusY": 520,
    "note": "মিজানের উত্তর: উনষাট"
  },
  {
    "id": "s15",
    "start": 39.5,
    "end": 42.46,
    "bg": "firti_courtyard_panoramic",
    "darkVignette": true,
    "chars": [
      {
        "key": "mizan",
        "x": 450,
        "bottom": 765,
        "expr": "upset",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.0
      },
      {
        "key": "abba",
        "x": 635,
        "bottom": 765,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      }
    ],
    "popups": [
      {
        "kind": "clock",
        "text": "প্রতিদিন একই প্রশ্ন...",
        "start": 40.2,
        "end": 42.4
      }
    ],
    "fromZoom": 1.18,
    "zoom": 1.04,
    "fromFocusX": 475,
    "focusX": 545,
    "fromFocusY": 520,
    "focusY": 485,
    "note": "প্রতিদিন একই প্রশ্ন"
  },
  {
    "id": "s16",
    "start": 42.46,
    "end": 46.78,
    "bg": "firti_gamcha_knot_closeup",
    "darkVignette": true,
    "chars": [],
    "popups": [
      {
        "kind": "items",
        "text": "গামছার খুঁটে বাঁধা কী যেন...",
        "start": 44.1,
        "end": 46.72
      }
    ],
    "fromZoom": 1.0,
    "zoom": 1.12,
    "fromFocusX": 360,
    "focusX": 365,
    "fromFocusY": 460,
    "focusY": 495,
    "note": "ক্লোজ-আপ ইনসার্ট: আব্বার গামছার খুঁটে বাঁধা গিঁট"
  },
  {
    "id": "s17",
    "start": 46.78,
    "end": 49.66,
    "bg": "firti_courtyard_panoramic",
    "darkVignette": false,
    "sfx": [
      {
        "file": "footsteps.wav",
        "at": 47.0,
        "volume": 0.13
      }
    ],
    "chars": [
      {
        "key": "mizan",
        "x": 420,
        "bottom": 765,
        "expr": "worried",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "abba",
        "x": 620,
        "bottom": 765,
        "expr": "normal",
        "pose": "walk",
        "walkFromX": 540,
        "walkToX": 745,
        "facing": "right"
      }
    ],
    "fromZoom": 1.0,
    "zoom": 1.08,
    "fromFocusX": 540,
    "focusX": 600,
    "fromFocusY": 475,
    "focusY": 485,
    "note": "আব্বা বাইরে বের হয়ে যেতেন"
  },
  {
    "id": "s18",
    "start": 49.66,
    "end": 52.75,
    "bg": "firti_courtyard_panoramic",
    "darkVignette": true,
    "sfx": [
      {
        "file": "footsteps.wav",
        "at": 49.85,
        "volume": 0.11
      }
    ],
    "chars": [
      {
        "key": "mizan",
        "x": 420,
        "bottom": 765,
        "expr": "worried",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "abba",
        "x": 635,
        "bottom": 765,
        "expr": "upset",
        "pose": "walk",
        "walkFromX": 745,
        "walkToX": 605,
        "facing": "left"
      }
    ],
    "popups": [
      {
        "kind": "items",
        "text": "গায়ে ধুলা • হাতে সিমেন্টের দাগ",
        "start": 50.0,
        "end": 52.7
      }
    ],
    "fromZoom": 1.08,
    "zoom": 1.18,
    "fromFocusX": 600,
    "focusX": 540,
    "fromFocusY": 485,
    "focusY": 510,
    "note": "দুপুরে ক্লান্ত, ধুলা ও সিমেন্ট মাখা হাতে ফেরা"
  },
  {
    "id": "s19",
    "start": 52.75,
    "end": 55.0,
    "bg": "firti_courtyard_panoramic",
    "darkVignette": true,
    "chars": [
      {
        "key": "mizan",
        "x": 420,
        "bottom": 765,
        "expr": "worried",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.0
      },
      {
        "key": "abba",
        "x": 605,
        "bottom": 765,
        "expr": "sad",
        "pose": "head_down",
        "facing": "left"
      }
    ],
    "fromZoom": 1.18,
    "zoom": 1.06,
    "fromFocusX": 540,
    "focusX": 510,
    "fromFocusY": 510,
    "focusY": 490,
    "note": "মিজান কখনো জিজ্ঞেস করেনি"
  },
  {
    "id": "s20",
    "start": 55.0,
    "end": 59.41,
    "bg": "firti_bedroom_interior",
    "darkVignette": false,
    "chars": [
      {
        "key": "mizan",
        "x": 270,
        "bottom": 768,
        "expr": "upset",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5,
        "talkRanges": [
          [
            56.65,
            59.35
          ]
        ]
      },
      {
        "key": "shiuli",
        "x": 465,
        "bottom": 768,
        "expr": "sad",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5
      }
    ],
    "bubbles": [
      {
        "text": "আব্বা আমারে ভারী ভাবে।\nরোজ দিন গোনে।",
        "y": 148,
        "speakerX": 275,
        "start": 56.65,
        "end": 59.35
      }
    ],
    "fromZoom": 1.0,
    "zoom": 1.14,
    "fromFocusX": 360,
    "focusX": 350,
    "fromFocusY": 475,
    "focusY": 500,
    "note": "ঘরের ভেতর শিউলির কাছে মিজানের ক্ষোভ"
  },
  {
    "id": "s21",
    "start": 59.41,
    "end": 62.21,
    "bg": "firti_bedroom_interior",
    "darkVignette": true,
    "chars": [
      {
        "key": "mizan",
        "x": 270,
        "bottom": 768,
        "expr": "worried",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "shiuli",
        "x": 465,
        "bottom": 768,
        "expr": "sad",
        "pose": "head_down",
        "facing": "right"
      }
    ],
    "fromZoom": 1.14,
    "zoom": 1.22,
    "fromFocusX": 350,
    "focusX": 410,
    "fromFocusY": 500,
    "focusY": 515,
    "note": "শিউলি চুপচাপ মুখ ঘুরিয়ে নিল"
  },
  {
    "id": "s22",
    "start": 62.21,
    "end": 65.41,
    "bg": "firti_courtyard_panoramic",
    "afternoonTint": true,
    "darkVignette": false,
    "sfx": [
      {
        "file": "crowd_murmur.wav",
        "at": 62.4,
        "volume": 0.08
      }
    ],
    "chars": [
      {
        "key": "guest1",
        "x": 235,
        "bottom": 754,
        "scale": 0.93,
        "expr": "normal",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.0
      },
      {
        "key": "nurul_chacha",
        "x": 335,
        "bottom": 762,
        "expr": "normal",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "mizan",
        "x": 445,
        "bottom": 768,
        "expr": "normal",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "guest2",
        "x": 555,
        "bottom": 756,
        "scale": 0.94,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      },
      {
        "key": "guest3",
        "x": 625,
        "bottom": 752,
        "scale": 0.92,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      }
    ],
    "popups": [
      {
        "kind": "year",
        "text": "৪৫ দিনের মাথায় • বিকাল",
        "start": 62.4,
        "end": 65.35
      }
    ],
    "fromZoom": 1.0,
    "zoom": 1.08,
    "fromFocusX": 450,
    "focusX": 450,
    "fromFocusY": 475,
    "focusY": 485,
    "note": "৪৫ দিনের মাথায় বিকেলে উঠানে ৫-৬ জন মানুষের আড্ডা"
  },
  {
    "id": "s23",
    "start": 65.41,
    "end": 68.74,
    "bg": "firti_courtyard_panoramic",
    "afternoonTint": true,
    "darkVignette": false,
    "chars": [
      {
        "key": "guest1",
        "x": 235,
        "bottom": 754,
        "scale": 0.93,
        "expr": "normal",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.0
      },
      {
        "key": "nurul_chacha",
        "x": 335,
        "bottom": 762,
        "expr": "warm",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "mizan",
        "x": 445,
        "bottom": 768,
        "expr": "warm",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "guest2",
        "x": 555,
        "bottom": 756,
        "scale": 0.94,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      },
      {
        "key": "guest3",
        "x": 625,
        "bottom": 752,
        "scale": 0.92,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      }
    ],
    "fromZoom": 1.08,
    "zoom": 1.14,
    "fromFocusX": 450,
    "focusX": 440,
    "fromFocusY": 485,
    "focusY": 505,
    "note": "নুরুল চাচাসহ প্রতিবেশীদের সাথে মিজানের কথা"
  },
  {
    "id": "s24",
    "start": 68.74,
    "end": 71.22,
    "bg": "firti_courtyard_panoramic",
    "afternoonTint": true,
    "darkVignette": false,
    "sfx": [
      {
        "file": "footsteps.wav",
        "at": 68.9,
        "volume": 0.12
      }
    ],
    "chars": [
      {
        "key": "guest1",
        "x": 235,
        "bottom": 754,
        "scale": 0.93,
        "expr": "normal",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.0
      },
      {
        "key": "nurul_chacha",
        "x": 335,
        "bottom": 762,
        "expr": "normal",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "mizan",
        "x": 445,
        "bottom": 768,
        "expr": "normal",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "guest2",
        "x": 555,
        "bottom": 756,
        "scale": 0.94,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      },
      {
        "key": "guest3",
        "x": 625,
        "bottom": 752,
        "scale": 0.92,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      },
      {
        "key": "abba",
        "x": 715,
        "bottom": 765,
        "expr": "normal",
        "pose": "walk",
        "facing": "left",
        "lookX": -3.5,
        "walkFromX": 830,
        "walkToX": 715
      }
    ],
    "fromZoom": 1.14,
    "zoom": 1.15,
    "fromFocusX": 440,
    "focusX": 510,
    "fromFocusY": 505,
    "focusY": 515,
    "note": "আব্বা সবার সামনে এসে দাঁড়ালেন"
  },
  {
    "id": "s25",
    "start": 71.22,
    "end": 73.55,
    "bg": "firti_courtyard_panoramic",
    "afternoonTint": true,
    "darkVignette": false,
    "chars": [
      {
        "key": "guest1",
        "x": 235,
        "bottom": 754,
        "scale": 0.93,
        "expr": "normal",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.0
      },
      {
        "key": "nurul_chacha",
        "x": 335,
        "bottom": 762,
        "expr": "normal",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "mizan",
        "x": 445,
        "bottom": 768,
        "expr": "upset",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "guest2",
        "x": 555,
        "bottom": 756,
        "scale": 0.94,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      },
      {
        "key": "guest3",
        "x": 625,
        "bottom": 752,
        "scale": 0.92,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      },
      {
        "key": "abba",
        "x": 715,
        "bottom": 765,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5,
        "talkRanges": [
          [
            72.1,
            73.5
          ]
        ]
      }
    ],
    "bubbles": [
      {
        "text": "আর কয়দিন আছিস রে?",
        "y": 152,
        "speakerX": 715,
        "start": 72.05,
        "end": 73.52
      }
    ],
    "fromZoom": 1.15,
    "zoom": 1.16,
    "fromFocusX": 510,
    "focusX": 540,
    "fromFocusY": 515,
    "focusY": 520,
    "note": "সবার সামনে আব্বার প্রশ্ন"
  },
  {
    "id": "s26",
    "start": 73.55,
    "end": 76.9,
    "bg": "firti_courtyard_panoramic",
    "afternoonTint": true,
    "darkVignette": true,
    "chars": [
      {
        "key": "guest1",
        "x": 235,
        "bottom": 754,
        "scale": 0.93,
        "expr": "normal",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.0
      },
      {
        "key": "nurul_chacha",
        "x": 335,
        "bottom": 762,
        "expr": "worried",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "mizan",
        "x": 445,
        "bottom": 768,
        "expr": "angry",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "guest2",
        "x": 555,
        "bottom": 756,
        "scale": 0.94,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      },
      {
        "key": "guest3",
        "x": 625,
        "bottom": 752,
        "scale": 0.92,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      },
      {
        "key": "abba",
        "x": 715,
        "bottom": 765,
        "expr": "worried",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5
      }
    ],
    "fromZoom": 1.16,
    "zoom": 1.18,
    "fromFocusX": 540,
    "focusX": 480,
    "fromFocusY": 520,
    "focusY": 520,
    "note": "মিজানের মাথায় রক্ত উঠে গেল"
  },
  {
    "id": "s27",
    "start": 76.9,
    "end": 79.3,
    "bg": "firti_courtyard_panoramic",
    "afternoonTint": true,
    "darkVignette": true,
    "chars": [
      {
        "key": "guest1",
        "x": 235,
        "bottom": 754,
        "scale": 0.93,
        "expr": "normal",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.0
      },
      {
        "key": "nurul_chacha",
        "x": 335,
        "bottom": 762,
        "expr": "worried",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "mizan",
        "x": 445,
        "bottom": 768,
        "expr": "angry",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5,
        "talkRanges": [
          [
            77.1,
            79.3
          ]
        ]
      },
      {
        "key": "guest2",
        "x": 555,
        "bottom": 756,
        "scale": 0.94,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      },
      {
        "key": "guest3",
        "x": 625,
        "bottom": 752,
        "scale": 0.92,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      },
      {
        "key": "abba",
        "x": 715,
        "bottom": 765,
        "expr": "sad",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5
      }
    ],
    "bubbles": [
      {
        "text": "আব্বা, রোজ রোজ একই কথা!",
        "y": 148,
        "speakerX": 445,
        "start": 77.15,
        "end": 79.28
      }
    ],
    "fromZoom": 1.18,
    "zoom": 1.18,
    "fromFocusX": 480,
    "focusX": 490,
    "fromFocusY": 520,
    "focusY": 520,
    "note": "মিজানের চিৎকার ১"
  },
  {
    "id": "s28",
    "start": 79.3,
    "end": 82.65,
    "bg": "firti_courtyard_panoramic",
    "afternoonTint": true,
    "darkVignette": true,
    "chars": [
      {
        "key": "guest1",
        "x": 235,
        "bottom": 754,
        "scale": 0.93,
        "expr": "normal",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.0
      },
      {
        "key": "nurul_chacha",
        "x": 335,
        "bottom": 762,
        "expr": "worried",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "mizan",
        "x": 445,
        "bottom": 768,
        "expr": "angry",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5,
        "talkRanges": [
          [
            79.3,
            82.6
          ]
        ]
      },
      {
        "key": "guest2",
        "x": 555,
        "bottom": 756,
        "scale": 0.94,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      },
      {
        "key": "guest3",
        "x": 625,
        "bottom": 752,
        "scale": 0.92,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      },
      {
        "key": "abba",
        "x": 715,
        "bottom": 765,
        "expr": "sad",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5
      }
    ],
    "popups": [
      {
        "kind": "items",
        "text": "ফিরতি টিকিট তো কাটাই আছে!",
        "start": 79.65,
        "end": 82.6
      }
    ],
    "fromZoom": 1.18,
    "zoom": 1.16,
    "fromFocusX": 490,
    "focusX": 500,
    "fromFocusY": 520,
    "focusY": 515,
    "note": "মিজানের চিৎকার ২: ফিরতি টিকিট তো কাটাই আছে!"
  },
  {
    "id": "s29",
    "start": 82.65,
    "end": 85.45,
    "bg": "firti_courtyard_panoramic",
    "afternoonTint": true,
    "darkVignette": true,
    "chars": [
      {
        "key": "guest1",
        "x": 235,
        "bottom": 754,
        "scale": 0.93,
        "expr": "normal",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.0
      },
      {
        "key": "nurul_chacha",
        "x": 335,
        "bottom": 762,
        "expr": "upset",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "mizan",
        "x": 445,
        "bottom": 768,
        "expr": "angry",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5,
        "talkRanges": [
          [
            82.65,
            85.45
          ]
        ]
      },
      {
        "key": "guest2",
        "x": 555,
        "bottom": 756,
        "scale": 0.94,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      },
      {
        "key": "guest3",
        "x": 625,
        "bottom": 752,
        "scale": 0.92,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      },
      {
        "key": "abba",
        "x": 715,
        "bottom": 765,
        "expr": "sad",
        "pose": "head_down",
        "facing": "left",
        "lookX": -3.5
      }
    ],
    "bubbles": [
      {
        "text": "আইজই চইলা যাই!\nমানুষ কী কইব?",
        "y": 145,
        "speakerX": 445,
        "start": 82.7,
        "end": 85.4
      }
    ],
    "fromZoom": 1.16,
    "zoom": 1.18,
    "fromFocusX": 500,
    "focusX": 490,
    "fromFocusY": 515,
    "focusY": 520,
    "note": "মিজানের চিৎকার ৩"
  },
  {
    "id": "s30",
    "start": 85.45,
    "end": 87.93,
    "bg": "firti_courtyard_panoramic",
    "afternoonTint": true,
    "darkVignette": true,
    "chars": [
      {
        "key": "guest1",
        "x": 235,
        "bottom": 754,
        "scale": 0.93,
        "expr": "normal",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.0
      },
      {
        "key": "nurul_chacha",
        "x": 335,
        "bottom": 762,
        "expr": "upset",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "mizan",
        "x": 445,
        "bottom": 768,
        "expr": "angry",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5,
        "talkRanges": [
          [
            85.45,
            87.9
          ]
        ]
      },
      {
        "key": "guest2",
        "x": 555,
        "bottom": 756,
        "scale": 0.94,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      },
      {
        "key": "guest3",
        "x": 625,
        "bottom": 752,
        "scale": 0.92,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      },
      {
        "key": "abba",
        "x": 715,
        "bottom": 765,
        "expr": "sad",
        "pose": "head_down",
        "facing": "left",
        "lookX": -3.5
      }
    ],
    "fromZoom": 1.18,
    "zoom": 1.18,
    "fromFocusX": 490,
    "focusX": 550,
    "fromFocusY": 520,
    "focusY": 520,
    "note": "আব্বা মাথা নিচু করে নীরবে শুনছেন"
  },
  {
    "id": "s31",
    "start": 87.93,
    "end": 92.25,
    "bg": "firti_courtyard_panoramic",
    "afternoonTint": true,
    "darkVignette": true,
    "chars": [
      {
        "key": "guest1",
        "x": 235,
        "bottom": 754,
        "scale": 0.93,
        "expr": "normal",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.0
      },
      {
        "key": "nurul_chacha",
        "x": 335,
        "bottom": 762,
        "expr": "worried",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5,
        "talkRanges": [
          [
            89.25,
            92.2
          ]
        ]
      },
      {
        "key": "mizan",
        "x": 445,
        "bottom": 768,
        "expr": "upset",
        "pose": "stand",
        "facing": "right",
        "lookX": -3.5
      },
      {
        "key": "guest2",
        "x": 555,
        "bottom": 756,
        "scale": 0.94,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      },
      {
        "key": "guest3",
        "x": 625,
        "bottom": 752,
        "scale": 0.92,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      },
      {
        "key": "abba",
        "x": 715,
        "bottom": 765,
        "expr": "sad",
        "pose": "head_down",
        "facing": "left",
        "lookX": -3.5
      }
    ],
    "bubbles": [
      {
        "text": "মিজান, বাপরে এইভাবে কইতে নাই।",
        "y": 152,
        "speakerX": 335,
        "start": 89.25,
        "end": 92.2
      }
    ],
    "fromZoom": 1.18,
    "zoom": 1.16,
    "fromFocusX": 550,
    "focusX": 420,
    "fromFocusY": 520,
    "focusY": 520,
    "note": "নুরুল চাচার শাসন"
  },
  {
    "id": "s32",
    "start": 92.25,
    "end": 94.25,
    "bg": "firti_courtyard_panoramic",
    "afternoonTint": true,
    "darkVignette": true,
    "chars": [
      {
        "key": "guest1",
        "x": 235,
        "bottom": 754,
        "scale": 0.93,
        "expr": "normal",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.0
      },
      {
        "key": "nurul_chacha",
        "x": 335,
        "bottom": 762,
        "expr": "normal",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "mizan",
        "x": 445,
        "bottom": 768,
        "expr": "upset",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "guest2",
        "x": 555,
        "bottom": 756,
        "scale": 0.94,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      },
      {
        "key": "guest3",
        "x": 625,
        "bottom": 752,
        "scale": 0.92,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      },
      {
        "key": "abba",
        "x": 715,
        "bottom": 765,
        "expr": "sad",
        "pose": "head_down",
        "facing": "left",
        "lookX": -3.5
      }
    ],
    "fromZoom": 1.16,
    "zoom": 1.18,
    "fromFocusX": 420,
    "focusX": 600,
    "fromFocusY": 520,
    "focusY": 525,
    "note": "আব্বা একটা কথাও বললেন না"
  },
  {
    "id": "s33",
    "start": 94.25,
    "end": 96.6,
    "bg": "firti_gamcha_knot_closeup",
    "darkVignette": true,
    "chars": [],
    "popups": [
      {
        "kind": "items",
        "text": "গামছার খুঁটটা মুঠায় চাইপা ধরলেন",
        "start": 94.45,
        "end": 96.55
      }
    ],
    "fromZoom": 1.04,
    "zoom": 1.18,
    "fromFocusX": 360,
    "focusX": 365,
    "fromFocusY": 480,
    "focusY": 515,
    "note": "গামছার খুঁট মুঠায় চেপে ধরার ক্লোজ-আপ"
  },
  {
    "id": "s34",
    "start": 96.6,
    "end": 99.34,
    "bg": "firti_courtyard_panoramic",
    "afternoonTint": true,
    "darkVignette": true,
    "sfx": [
      {
        "file": "footsteps.wav",
        "at": 96.8,
        "volume": 0.11
      }
    ],
    "chars": [
      {
        "key": "guest1",
        "x": 235,
        "bottom": 754,
        "scale": 0.93,
        "expr": "normal",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.0
      },
      {
        "key": "nurul_chacha",
        "x": 335,
        "bottom": 762,
        "expr": "normal",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "mizan",
        "x": 445,
        "bottom": 768,
        "expr": "upset",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "guest2",
        "x": 555,
        "bottom": 756,
        "scale": 0.94,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      },
      {
        "key": "guest3",
        "x": 625,
        "bottom": 752,
        "scale": 0.92,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.0
      },
      {
        "key": "abba",
        "x": 715,
        "bottom": 765,
        "expr": "sad",
        "pose": "walk",
        "facing": "right",
        "lookX": -3.5,
        "walkFromX": 715,
        "walkToX": 860
      }
    ],
    "fromZoom": 1.18,
    "zoom": 1.04,
    "fromFocusX": 600,
    "focusX": 530,
    "fromFocusY": 525,
    "focusY": 485,
    "note": "আব্বা নীরবে ঘুরে ঘরের দিকে চলে গেলেন"
  },
  {
    "id": "s35",
    "start": 99.34,
    "end": 102.15,
    "bg": "firti_bedroom_interior",
    "darkVignette": true,
    "sfx": [
      {
        "file": "clock_tick.wav",
        "at": 99.45,
        "volume": 0.1
      }
    ],
    "chars": [
      {
        "key": "mizan",
        "x": 455,
        "bottom": 768,
        "expr": "worried",
        "pose": "stand",
        "facing": "left"
      }
    ],
    "popups": [
      {
        "kind": "clock",
        "text": "পরদিন ভোর ৫:০০টা",
        "start": 99.8,
        "end": 102.1
      }
    ],
    "fromZoom": 1.0,
    "zoom": 1.08,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 445,
    "focusY": 430,
    "note": "ভোর ৫টায় মিজানের ঘুম ভাঙল"
  },
  {
    "id": "s36",
    "start": 102.15,
    "end": 104.78,
    "bg": "firti_bedroom_interior",
    "darkVignette": true,
    "chars": [
      {
        "key": "mizan",
        "x": 455,
        "bottom": 768,
        "expr": "worried",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5
      }
    ],
    "popups": [
      {
        "kind": "items",
        "text": "আব্বার বিছানা খালি",
        "start": 102.3,
        "end": 104.7
      }
    ],
    "fromZoom": 1.08,
    "zoom": 1.18,
    "fromFocusX": 360,
    "focusX": 290,
    "fromFocusY": 430,
    "focusY": 520,
    "note": "আব্বার খালি বিছানা"
  },
  {
    "id": "s37",
    "start": 104.78,
    "end": 107.1,
    "bg": "firti_bedroom_interior",
    "darkVignette": true,
    "sfx": [
      {
        "file": "whoosh.wav",
        "at": 105.4,
        "volume": 0.11
      }
    ],
    "chars": [
      {
        "key": "mizan",
        "x": 475,
        "bottom": 768,
        "expr": "surprised",
        "pose": "walk",
        "walkFromX": 455,
        "walkToX": 525,
        "facing": "right"
      }
    ],
    "popups": [
      {
        "kind": "badge",
        "text": "বালতি আর বেলচার শব্দ...",
        "start": 105.2,
        "end": 107.05
      }
    ],
    "fromZoom": 1.18,
    "zoom": 1.08,
    "fromFocusX": 290,
    "focusX": 420,
    "fromFocusY": 520,
    "focusY": 495,
    "note": "বালতি আর বেলচার শব্দ শুনে দরজার দিকে এগোনো"
  },
  {
    "id": "s38",
    "start": 107.1,
    "end": 110.22,
    "bg": "firti_shop_construction_dawn",
    "darkVignette": false,
    "sfx": [
      {
        "file": "morning_birds.wav",
        "at": 107.2,
        "volume": 0.08
      },
      {
        "file": "footsteps.wav",
        "at": 107.6,
        "volume": 0.12
      }
    ],
    "chars": [
      {
        "key": "mizan",
        "x": 165,
        "bottom": 775,
        "expr": "worried",
        "pose": "walk",
        "walkFromX": 95,
        "walkToX": 165,
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "abba",
        "x": 375,
        "bottom": 745,
        "scale": 0.94,
        "expr": "upset",
        "pose": "carry_bucket",
        "facing": "right"
      },
      {
        "key": "hasan",
        "x": 515,
        "bottom": 750,
        "scale": 0.94,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5
      }
    ],
    "fromZoom": 1.0,
    "zoom": 1.05,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 475,
    "focusY": 475,
    "note": "ভোরের আলোয় রাস্তার ধারে অর্ধেক গাঁথা ইটের ঘর ও বাঁশের ভারা"
  },
  {
    "id": "s39",
    "start": 110.22,
    "end": 113.93,
    "bg": "firti_shop_construction_dawn",
    "darkVignette": false,
    "chars": [
      {
        "key": "mizan",
        "x": 165,
        "bottom": 775,
        "expr": "surprised",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "abba",
        "x": 375,
        "bottom": 745,
        "scale": 0.94,
        "expr": "upset",
        "pose": "carry_bucket",
        "facing": "right"
      },
      {
        "key": "hasan",
        "x": 515,
        "bottom": 750,
        "scale": 0.94,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5
      }
    ],
    "popups": [
      {
        "kind": "items",
        "text": "অর্ধেক গাঁথা ইটের ঘর • বাঁশের ভারা",
        "start": 111.9,
        "end": 113.88
      }
    ],
    "fromZoom": 1.05,
    "zoom": 1.12,
    "fromFocusX": 360,
    "focusX": 385,
    "fromFocusY": 475,
    "focusY": 485,
    "note": "অর্ধেক গাঁথা ইটের ঘর দেখে স্তব্ধ মিজান"
  },
  {
    "id": "s40",
    "start": 113.93,
    "end": 116.89,
    "bg": "firti_shop_construction_dawn",
    "darkVignette": false,
    "chars": [
      {
        "key": "mizan",
        "x": 165,
        "bottom": 775,
        "expr": "surprised",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "abba",
        "x": 375,
        "bottom": 745,
        "scale": 0.94,
        "expr": "upset",
        "pose": "carry_bucket",
        "facing": "right"
      },
      {
        "key": "hasan",
        "x": 515,
        "bottom": 750,
        "scale": 0.94,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5
      }
    ],
    "fromZoom": 1.12,
    "zoom": 1.22,
    "fromFocusX": 385,
    "focusX": 375,
    "fromFocusY": 485,
    "focusY": 500,
    "note": "বাঁশের ভারার ভেতরে আব্বা!"
  },
  {
    "id": "s41",
    "start": 116.89,
    "end": 120.01,
    "bg": "firti_shop_construction_dawn",
    "darkVignette": true,
    "chars": [
      {
        "key": "mizan",
        "x": 165,
        "bottom": 775,
        "expr": "sad",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "abba",
        "x": 375,
        "bottom": 745,
        "scale": 0.94,
        "expr": "upset",
        "pose": "carry_bucket",
        "facing": "right"
      },
      {
        "key": "hasan",
        "x": 515,
        "bottom": 750,
        "scale": 0.94,
        "expr": "worried",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5
      }
    ],
    "popups": [
      {
        "kind": "year",
        "text": "৭১ বছর বয়সে মাথায় বালুর বালতি!",
        "start": 117.1,
        "end": 119.95
      }
    ],
    "fromZoom": 1.22,
    "zoom": 1.24,
    "fromFocusX": 375,
    "focusX": 365,
    "fromFocusY": 500,
    "focusY": 495,
    "note": "৭১ বছর বয়সে আব্বার মাথায় বালুর বালতি!"
  },
  {
    "id": "s42",
    "start": 120.01,
    "end": 123.29,
    "bg": "firti_shop_construction_dawn",
    "darkVignette": false,
    "chars": [
      {
        "key": "mizan",
        "x": 165,
        "bottom": 775,
        "expr": "sad",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "abba",
        "x": 375,
        "bottom": 745,
        "scale": 0.94,
        "expr": "normal",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "hasan",
        "x": 515,
        "bottom": 750,
        "scale": 0.94,
        "expr": "worried",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5,
        "talkRanges": [
          [
            121.5,
            123.29
          ]
        ]
      }
    ],
    "bubbles": [
      {
        "text": "চাচা, চৌদ্দ দিনে ছাদ, দরজা\nসব হইব না।",
        "y": 145,
        "speakerX": 515,
        "start": 121.5,
        "end": 123.29
      }
    ],
    "fromZoom": 1.24,
    "zoom": 1.2,
    "fromFocusX": 365,
    "focusX": 465,
    "fromFocusY": 495,
    "focusY": 510,
    "note": "রাজমিস্ত্রি হাসানের কথা ১"
  },
  {
    "id": "s43",
    "start": 123.29,
    "end": 125.61,
    "bg": "firti_shop_construction_dawn",
    "darkVignette": false,
    "chars": [
      {
        "key": "mizan",
        "x": 165,
        "bottom": 775,
        "expr": "sad",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "abba",
        "x": 375,
        "bottom": 745,
        "scale": 0.94,
        "expr": "normal",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "hasan",
        "x": 515,
        "bottom": 750,
        "scale": 0.94,
        "expr": "worried",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5,
        "talkRanges": [
          [
            123.29,
            125.55
          ]
        ]
      }
    ],
    "bubbles": [
      {
        "text": "চাচা, চৌদ্দ দিনে ছাদ, দরজা\nসব হইব না।",
        "y": 145,
        "speakerX": 515,
        "start": 123.29,
        "end": 125.55
      }
    ],
    "popups": [
      {
        "kind": "clock",
        "text": "হাতে মাত্র ১৪ দিন",
        "start": 123.35,
        "end": 125.55
      }
    ],
    "fromZoom": 1.2,
    "zoom": 1.2,
    "fromFocusX": 465,
    "focusX": 475,
    "fromFocusY": 510,
    "focusY": 510,
    "note": "রাজমিস্ত্রি হাসানের কথা ২"
  },
  {
    "id": "s44",
    "start": 125.61,
    "end": 129.05,
    "bg": "firti_shop_construction_dawn",
    "darkVignette": false,
    "chars": [
      {
        "key": "mizan",
        "x": 165,
        "bottom": 775,
        "expr": "sad",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "abba",
        "x": 375,
        "bottom": 745,
        "scale": 0.94,
        "expr": "worried",
        "pose": "wipe_eyes",
        "facing": "right",
        "lookX": 3.5,
        "talkRanges": [
          [
            127.5,
            129.05
          ]
        ]
      },
      {
        "key": "hasan",
        "x": 515,
        "bottom": 750,
        "scale": 0.94,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5
      }
    ],
    "bubbles": [
      {
        "text": "হইতেই হইব রে।",
        "y": 152,
        "speakerX": 375,
        "start": 127.5,
        "end": 129.05
      }
    ],
    "fromZoom": 1.2,
    "zoom": 1.22,
    "fromFocusX": 475,
    "focusX": 375,
    "fromFocusY": 510,
    "focusY": 515,
    "note": "আব্বা ঘাম মুছে বললেন: হইতেই হইব রে"
  },
  {
    "id": "s45",
    "start": 129.05,
    "end": 131.25,
    "bg": "firti_shop_construction_dawn",
    "darkVignette": true,
    "chars": [
      {
        "key": "mizan",
        "x": 165,
        "bottom": 775,
        "expr": "sad",
        "pose": "stand",
        "facing": "right",
        "tears": true,
        "lookX": 3.5
      },
      {
        "key": "abba",
        "x": 375,
        "bottom": 745,
        "scale": 0.94,
        "expr": "sad",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5,
        "talkRanges": [
          [
            129.05,
            131.2
          ]
        ]
      },
      {
        "key": "hasan",
        "x": 515,
        "bottom": 750,
        "scale": 0.94,
        "expr": "sad",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5
      }
    ],
    "bubbles": [
      {
        "text": "ও তো চৌদ্দ দিন পরে চইলা যাইব।",
        "y": 152,
        "speakerX": 375,
        "start": 129.1,
        "end": 131.2
      }
    ],
    "fromZoom": 1.22,
    "zoom": 1.2,
    "fromFocusX": 375,
    "focusX": 365,
    "fromFocusY": 515,
    "focusY": 515,
    "note": "ও তো চৌদ্দ দিন পরে চইলা যাইব!"
  },
  {
    "id": "s46",
    "start": 131.25,
    "end": 133.9,
    "bg": "firti_shop_construction_dawn",
    "darkVignette": true,
    "chars": [
      {
        "key": "mizan",
        "x": 165,
        "bottom": 775,
        "expr": "sad",
        "pose": "stand",
        "facing": "right",
        "tears": true,
        "shadowFace": true,
        "lookX": 3.5
      },
      {
        "key": "abba",
        "x": 375,
        "bottom": 745,
        "scale": 0.94,
        "expr": "sad",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "hasan",
        "x": 515,
        "bottom": 750,
        "scale": 0.94,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5
      }
    ],
    "fromZoom": 1.2,
    "zoom": 1.22,
    "fromFocusX": 365,
    "focusX": 305,
    "fromFocusY": 515,
    "focusY": 525,
    "note": "গেটের পাশে পাথর হয়ে দাঁড়িয়ে কাঁদছে মিজান"
  },
  {
    "id": "s47",
    "start": 133.9,
    "end": 137.6,
    "bg": "firti_shop_construction_dawn",
    "darkVignette": false,
    "chars": [
      {
        "key": "mizan",
        "x": 165,
        "bottom": 775,
        "expr": "sad",
        "pose": "stand",
        "facing": "right",
        "tears": true,
        "lookX": 3.5
      },
      {
        "key": "abba",
        "x": 375,
        "bottom": 745,
        "scale": 0.94,
        "expr": "normal",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "hasan",
        "x": 515,
        "bottom": 750,
        "scale": 0.94,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5,
        "talkRanges": [
          [
            135.25,
            137.6
          ]
        ]
      }
    ],
    "bubbles": [
      {
        "text": "চাচা, সাইনবোর্ডওয়ালা কাল আসব।",
        "y": 152,
        "speakerX": 515,
        "start": 135.25,
        "end": 137.55
      }
    ],
    "fromZoom": 1.22,
    "zoom": 1.18,
    "fromFocusX": 305,
    "focusX": 455,
    "fromFocusY": 525,
    "focusY": 510,
    "note": "হাসানের প্রশ্ন: সাইনবোর্ডওয়ালা কাল আসবে"
  },
  {
    "id": "s48",
    "start": 137.6,
    "end": 139.55,
    "bg": "firti_shop_construction_dawn",
    "darkVignette": false,
    "chars": [
      {
        "key": "mizan",
        "x": 165,
        "bottom": 775,
        "expr": "sad",
        "pose": "stand",
        "facing": "right",
        "tears": true,
        "lookX": 3.5
      },
      {
        "key": "abba",
        "x": 375,
        "bottom": 745,
        "scale": 0.94,
        "expr": "normal",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "hasan",
        "x": 515,
        "bottom": 750,
        "scale": 0.94,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5,
        "talkRanges": [
          [
            137.6,
            139.15
          ]
        ]
      }
    ],
    "bubbles": [
      {
        "text": "দোকানের নাম কী লিখব?",
        "y": 152,
        "speakerX": 515,
        "start": 137.62,
        "end": 139.35
      }
    ],
    "fromZoom": 1.18,
    "zoom": 1.2,
    "fromFocusX": 455,
    "focusX": 435,
    "fromFocusY": 510,
    "focusY": 510,
    "note": "দোকানের নাম কী লিখব?"
  },
  {
    "id": "s49",
    "start": 139.55,
    "end": 142.45,
    "bg": "firti_shop_construction_dawn",
    "darkVignette": true,
    "chars": [
      {
        "key": "mizan",
        "x": 165,
        "bottom": 775,
        "expr": "sad",
        "pose": "stand",
        "facing": "right",
        "tears": true,
        "lookX": 3.5
      },
      {
        "key": "abba",
        "x": 375,
        "bottom": 745,
        "scale": 0.94,
        "expr": "warm",
        "pose": "stand",
        "facing": "right",
        "lookX": 3.5
      },
      {
        "key": "hasan",
        "x": 515,
        "bottom": 750,
        "scale": 0.94,
        "expr": "normal",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5
      }
    ],
    "fromZoom": 1.2,
    "zoom": 1.24,
    "fromFocusX": 435,
    "focusX": 380,
    "fromFocusY": 510,
    "focusY": 515,
    "note": "আব্বা এক মুহূর্ত চুপ থাকলেন"
  },
  {
    "id": "s50",
    "start": 142.45,
    "end": 144.85,
    "bg": "firti_signboard_closeup",
    "darkVignette": false,
    "sfx": [
      {
        "file": "whoosh.wav",
        "at": 142.5,
        "volume": 0.12
      }
    ],
    "chars": [],
    "popups": [
      {
        "kind": "year",
        "text": "“মিজান স্টোর”",
        "start": 142.9,
        "end": 144.8,
        "y": 785
      }
    ],
    "fromZoom": 1.0,
    "zoom": 1.12,
    "fromFocusX": 360,
    "focusX": 360,
    "fromFocusY": 445,
    "focusY": 430,
    "note": "ক্লোজ-আপ: “মিজান স্টোর” সাইনবোর্ড!"
  },
  {
    "id": "s51",
    "start": 144.85,
    "end": 148.08,
    "bg": "firti_shop_construction_dawn",
    "darkVignette": true,
    "chars": [
      {
        "key": "mizan",
        "x": 205,
        "bottom": 775,
        "expr": "sad",
        "pose": "wipe_eyes",
        "facing": "right",
        "tears": true,
        "shadowFace": true,
        "lookX": 3.5
      },
      {
        "key": "abba",
        "x": 415,
        "bottom": 745,
        "scale": 0.94,
        "expr": "warm",
        "pose": "stand",
        "facing": "left",
        "lookX": -3.5
      },
      {
        "key": "hasan",
        "x": 545,
        "bottom": 750,
        "scale": 0.94,
        "expr": "warm",
        "pose": "stand",
        "facing": "left"
      }
    ],
    "popups": [
      {
        "kind": "items",
        "text": "আমার নামে কেন?",
        "start": 146.4,
        "end": 148.05,
        "y": 800
      }
    ],
    "fromZoom": 1.04,
    "zoom": 1.18,
    "fromFocusX": 340,
    "focusX": 310,
    "fromFocusY": 495,
    "focusY": 520,
    "note": "ক্লাইম্যাক্স সমাপ্তি: আমি জীবনে কোনোদিন দোকান চাই নাই, আমার নামে কেন?"
  }
];
