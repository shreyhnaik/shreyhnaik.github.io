// Everything the home page shows lives here. This is the only file to edit.
// Change only the text between quotes. Keep commas and brackets as they are.

export default {
  intro: {
    // Seconds each language stays on screen. The intro loops.
    secondsPerSlide: 4,

    // In order of appearance.
    // photo:       name in assets/photos/ (each photo exists as
    //              <name>-1000.webp and <name>-2000.webp)
    // smallImage / bigImage: my handwriting, a file in assets/handwriting/.
    //              .svg files are written stroke by stroke. Leave "" to show
    //              the text next to it in a stand-in font.
    // focus:       which part of the photo stays visible on narrow phones
    //              ("left-right top-bottom", each 0% to 100%).
    slides: [
      {
        code: "gu",
        small: "મારું નામ", smallImage: "gu-small.svg",
        big: "શ્રેય", bigImage: "gu-big.svg",
        photo: "navsari", place: "navsari", focus: "45% 50%",
      },
      {
        code: "hi",
        small: "मेरा नाम", smallImage: "hi-small.svg",
        big: "श्रेय", bigImage: "hi-big.svg",
        photo: "mumbai", place: "mumbai", focus: "62% 50%",
      },
      {
        code: "en",
        small: "my name is", smallImage: "en-small.svg",
        big: "Shrey", bigImage: "en-big.svg",
        photo: "london", place: "london", focus: "70% 50%",
      },
      {
        code: "de",
        small: "ich heiße", smallImage: "de-small.svg",
        big: "Shrey", bigImage: "de-big.svg",
        photo: "karlsruhe", place: "karlsruhe", focus: "60% 45%",
      },
    ],
  },

  // The changing words in the bottom corners.
  // startAfter: extra seconds before the first change, so the two
  // corners take turns instead of changing at the same moment.
  // { text: "...", heart: true } draws a small heart next to that word.
  tickers: {
    make: {
      label: "I make",
      secondsPerWord: 2.4,
      startAfter: 0,
      words: ["3D models", "coffee", "stuff", "jokes", "Plans"],
    },
    like: {
      label: "I like",
      secondsPerWord: 2.4,
      startAfter: 1.2,
      words: ["Mutter paneer", "winter", "Don Toliver", { text: "You", heart: true }],
    },
  },

  // Where people can reach me. Used by the Contact block and the Songs card.
  // The email address itself is not shown, only its icon.
  links: {
    linkedin: "https://www.linkedin.com/in/shreyhnaik/",
    instagram: "https://www.instagram.com/shreyhnaik/",
    spotify: "https://open.spotify.com/user/31s3oarpyylzibtsttb43vbgmeve",
    // Split in two so spam robots have a harder time reading it.
    email: { name: "snaik.de", domain: "gmail.com" },
  },

  // The blocks below the intro, in order. Each shows its title and drawing.
  // kind "timeline": opens a list of steps, newest first. Each step:
  //   logo     file in assets/logos/ ("" shows a small drawing instead,
  //            picked with drawing: "book", "cube", ...)
  //   title, place, when ("" to leave out)
  //   note     one sentence (optional)
  //   points   list of sentences, shown as bullet points (optional)
  //   A timeline can also have sections, each with a title and its own
  //   steps, or with skills: [{ label, items: [...] }].
  // kind "ennui": opens the Movies and Songs cards.
  // kind "contact": shows the contact logos right on the block.
  blocks: [
    {
      id: "academic",
      kind: "timeline",
      title: "Academics",
      steps: [
        {
          logo: "kit.png",
          title: "B.Sc. Mechatronik und Informationstechnik",
          place: "Karlsruher Institut für Technologie (KIT), Karlsruhe",
          when: "Oct 2024 – now",
        },
        {
          logo: "mlu.png",
          title: "Studienkolleg",
          place: "Martin-Luther-Universität Halle-Wittenberg, Halle (Saale)",
          when: "Feb 2023 – Jan 2024",
        },
        { logo: "", drawing: "book", title: "School", place: "Divine Public School, Navsari", when: "" },
      ],
    },
    {
      id: "engineering",
      kind: "timeline",
      title: "Professional life",
      sections: [
        {
          title: "Work",
          steps: [
            {
              logo: "daimler-truck.png",
              title: "Intern, Manufacturing Engineering Cab Trim",
              place: "Daimler Truck AG, Wörth am Rhein",
              when: "Dec 2026 – Mar 2027",
              points: [
                "Analysing, planning and optimising manufacturing and assembly processes in truck cab production.",
                "Supporting the design of assembly workstations, production equipment and shopfloor layouts.",
                "Collecting and evaluating production and process data to find improvements.",
                "Coordinating between production, logistics and engineering departments during process planning.",
              ],
            },
            {
              logo: "ka-raceing.svg",
              title: "Electronics sub-team",
              place: "KA-RaceIng e.V., Formula Student team of KIT, Karlsruhe",
              when: "Oct 2025 – Sep 2026",
              points: [
                "Led the development of the Power Distribution Unit (PDU) for a hydrogen-powered race car, from first concept to working prototype.",
                "Circuit design and PCB layout in Altium Designer, then full system testing.",
                "CAN network analysis in CANoe; version control and teamwork through Git.",
              ],
            },
          ],
        },
        {
          title: "Projects",
          steps: [
            {
              logo: "kit.png",
              title: "Autonomous cooperative robots: crane and transporter",
              place: "Institute of Product Engineering (IPEK), KIT",
              when: "Oct 2026 – Mar 2027",
              points: [
                "A crane and a transporter that work together to pick and stack building materials on their own, tested successfully in competition.",
                "Responsible for the 3D CAD, collision checks and design for manufacturing of all parts: sheet metal, laser-cut HDF and 3D prints.",
              ],
            },
            {
              logo: "kit.png",
              title: "Systems Engineering and AI Methods (SEKI) Lab",
              place: "Institute for Information Processing Technologies (ITIV), KIT",
              when: "May – Aug 2026",
              points: [
                "Machine learning: cross-validation and k-means from scratch; trained classifiers (logistic regression, decision trees, k-NN) with scikit-learn.",
                "Deep learning and computer vision: backpropagation, 2D convolution and max-pooling from scratch; compared MLP and CNN on MNIST and CIFAR-10 in Keras/TensorFlow.",
              ],
            },
            {
              logo: "",
              drawing: "cube",
              title: "3D modelling and CAD",
              place: "My own projects",
              when: "ongoing",
              points: [
                "A desk fan, chess pieces, 3D-printable hinges and gear systems.",
                "A gearbox and an automatic marble run, designed from scratch.",
              ],
            },
          ],
        },
        {
          title: "Skills",
          skills: [
            { label: "Electronics and hardware", items: ["CAD", "Simulation", "PCB design", "Circuit analysis"] },
            { label: "Embedded systems", items: ["Computer vision", "Object detection", "Machine learning"] },
            { label: "Programming", items: ["Python", "MATLAB/Simulink"] },
            { label: "Tools", items: ["Siemens NX", "Autodesk Fusion 360", "Altium Designer", "CANoe", "Git", "MS Office"] },
            { label: "Languages", items: ["Gujarati (native)", "Hindi (native)", "English (fluent)", "German (C1)"] },
          ],
        },
      ],
    },
    {
      id: "ennui",
      kind: "ennui",
      title: "Ennui Antidote",
      movies: {
        title: "Movies",
        // Shown in this order. category: wholesome, drama, romance or motivational.
        list: [
          { name: "Zindagi Na Milegi Dobara", category: "wholesome" },
          { name: "Dil Dhadakne Do", category: "wholesome" },
          { name: "Omkara", category: "drama" },
          { name: "Yuva", category: "drama" },
          { name: "No Smoking", category: "drama" },
          { name: "Race 1 & 2", category: "drama" },
          { name: "Love Aaj Kal (2009)", category: "romance" },
          { name: "Bhaag Milkha Bhaag", category: "motivational" },
          { name: "The Man Who Knew Infinity", category: "motivational" },
        ],
      },
      songs: {
        title: "Songs",
        text: "what I have on repeat",
        button: "open my spotify",
      },
    },
    {
      id: "contact",
      kind: "contact",
      title: "Contact",
    },
  ],
};
