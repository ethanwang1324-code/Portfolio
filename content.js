/* ============================================================
   EDIT THIS FILE TO CHANGE YOUR WEBSITE.
   Change only the words between the quote marks "like this".
   Keep the quotes, and keep a comma after every row. Save, then open index.html to see it.
   Need a quote mark inside your text? Use ' and not ".
   ============================================================ */

const SITE = {

  /* ---------- COLOUR THEMES ----------
     The small squares at the top right switch between these.
     The first one is what people see when they open the site.
     Pick new codes at https://htmlcolorcodes.com
     "accent" is the main colour: links, icons, charts, mountain and wheels. */
  themes: [
    { name: "blue",  background: "#0a0c0f", text: "#eef3f6", softText: "#9aa7b0", lines: "#28313a", accent: "#8ecbff" },
    { name: "rose",  background: "#0e0a0c", text: "#f8f0f2", softText: "#b3a0a6", lines: "#3a2a30", accent: "#ff8fab" },
    { name: "white", background: "#0a0a0a", text: "#f4f4f4", softText: "#a3a3a3", lines: "#303030", accent: "#ffffff" }
  ],

  /* ---------- TOP OF THE HOME PAGE ---------- */
  name:     "Ethan Wang",
  location: "Markham, Ontario",
  handle:   "ethan.wang1324@gmail.com",
  study:    "Automotive & vehicle engineering at",
  school:   "McMaster University",
  term:     "Summer 2027 co-op",
  photo:    "ethan.jpg",

  /* ---------- LINKS NEXT TO YOUR PHOTO ---------- */
  links: [
    { icon: "mail", label: "Email",    url: "mailto:ethan.wang1324@gmail.com" },
    { icon: "link", label: "LinkedIn", url: "https://www.linkedin.com/in/ethan-wang123" },
    { icon: "github", label: "GitHub", url: "https://github.com/ethanwang1324-code" }
  ],

  /* ---------- TEAM LOGO UNDER THE LINKS ---------- */
  logo: { image: "logo.png", label: "MAC Formula Electric", url: "https://macformularacing.com/" },

  email: "ethan.wang1324@gmail.com",

  /* ---------- ABOUT ME ----------
     To add a line, copy one whole { ... }, row and change it.
     To remove a line, delete the whole row.
     Icons you can use: racecar, badminton, wrench, chart, teach, camera,
     music, game, book, travel, food, star, basketball, car
     To use your own picture, put it in the same folder as index.html and
     write its full file name, like icon: "mountain.jpg" */
  about: [
    { icon: "racecar",   text: "Vehicle dynamics on Mac Formula Electric" },
    { icon: "Badminton.png",   text: "I love playing badminton and got a few awards OFSAA boys doubles gold (2026), Canadian Nationals bronze (2024)" },
    { icon: "Mountain.png",   text: "I love playing basketball and hiking in my freetime" },
    { icon: "Porsche.png",   text: "Want to design race cars and supercars" },
  ],

  /* ---------- PROJECTS ---------- */
  projects: {
    acceleration: {
      title: "Longitudinal acceleration model",
      where: "Mac Formula Electric, 2026 to present",
      tools: "MATLAB, Simulink",
      short: "A launch simulation that finds what limits the car over 75 m.",
      long:  "I'm helping a teammate build a Simulink model that predicts how the car launches over 75 m. I also write parts of the MATLAB script that runs the study and plots the results, so we can see what limits acceleration most.",
      facts: [
        ["71", "simulation cases run from one command"],
        ["8",  "parameters changed by 10% each way"],
        ["25", "gear ratios compared"]
      ]
    },
    suspension: {
      title: "Suspension in Adams Car", 
      where: "Learning project",
      tools: "Adams Car",
      short: "How a suspension moves through its travel, and what that does to camber.",
      long:  "I'm learning Adams Car to see how a suspension moves through its travel, and what that does to camber and roll centre."
    }
  },

  /* ---------- EXPERIENCE ---------- */
  experience: [
    { place: "Mac Formula Electric", role: "Vehicle dynamics team member", dates: "Sep 2026 to present", points: [
      "Helped a teammate build a longitudinal acceleration model in Simulink from scratch, for a 290 kg car over a 75 m launch",
      "Wrote sections of the MATLAB script that runs 71 simulation cases from one command and exports 5 result figures",
      "Studied how a 10% change in each of 8 parameters affects 75 m time, and compared 25 gear ratios from 6:1 to 30:1",
      "Used 5 wind tunnel runs from 51 to 92 km/h, which fit a drag coefficient of 0.86 and a downforce coefficient of 1.29",
      "Used the team's Pacejka tyre fit, where grip peaks at about 7% slip, and a 27.8 Nm motor torque curve for each of two rear motors",
      "Model prediction at 12.9:1 gearing: 75 m in 4.5 s at 72% throttle, against 5.2 s at full throttle, where the rear tyres spin"
    ]},
    { place: "TYT Auto Ltd.", role: "Automotive shop assistant", dates: "Jun to Aug 2026", points: [
      "Performed oil changes and assisted licensed mechanics with checks and repairs",
      "Assisted with suspension repairs, including shock absorber replacement",
      "Used lifts, pneumatic impact guns and hand tools under shop safety procedures"
    ]},
    { place: "Kumon", role: "Instructor", dates: "Sep 2025 to Aug 2026", points: [
      "Taught students one-on-one and in groups, adapting explanations to each student",
      "Graded work, tracked progress and pointed out where to improve"
    ]}
  ],

  education: [
    "Bachelor of Technology (Co-op), Automotive and Vehicle Engineering Technology, McMaster University, from 2026",
    "International Baccalaureate Diploma, St. Robert Catholic High School, 2026"
  ],
  skills: ["MATLAB", "Simulink", "Adams Car (introductory)", "SolidWorks", "Fusion 360", "Python", "C++", "Workshop tools"],
  awards: [
    "OFSAA Badminton, boys doubles gold, 2026",
    "Canadian Badminton Nationals, bronze, 2024",
    "Wharton Global High School Investment Competition, semifinalist, 2025",
    "Engineers Without Borders Social Change and Youth Leadership Conference, semifinalist, 2024"
  ]
};
