// Data for the "What's in a Computer?" webquest.
// Each part has a Sketchfab 3D model (real, embeddable models found on sketchfab.com).
// To swap a model: replace `sketchfabId` with the hash at the end of any Sketchfab
// model URL (e.g. sketchfab.com/3d-models/name-THIS_PART) and update the credit.
// Wording is kept short and simple for younger readers.

const PARTS = [
  {
    id: "motherboard",
    name: "Motherboard",
    category: "Core",
    tagline: "The big board that connects all the parts.",
    sketchfabId: "3bc94057328243d4b341a55f59160f8a",
    credit: "MotherBoard + Components by Daniel Cardona",
    creditUrl: "https://sketchfab.com/3d-models/motherboard-components-3bc94057328243d4b341a55f59160f8a",
    whatIsIt:
      "The motherboard is the big, flat board inside the computer. Every other part plugs into it.",
    whatItDoes:
      "It connects all the parts so they can work together and share power. Thin metal lines on the board carry electricity and information from one part to another.",
    facts: [
      "The CPU, RAM, and graphics card all plug into it.",
      "It comes in different sizes, like ATX (big) and Micro-ATX (small).",
      "The back edge has plugs for USB, the monitor, and the internet.",
      "It is one of the largest parts in the computer.",
    ],
    analogy: "It's like the roads of a city. Roads connect every building so things can move around.",
  },
  {
    id: "cpu",
    name: "CPU (Processor)",
    category: "Core",
    tagline: "The “brain” that does the thinking.",
    sketchfabId: "efb6b95b255c4a37a9661df178ea3bb3",
    credit: "PC CPU processor by apleesee",
    creditUrl: "https://sketchfab.com/3d-models/pc-cpu-processor-efb6b95b255c4a37a9661df178ea3bb3",
    whatIsIt:
      "The CPU is a small chip about the size of a stamp. It snaps into a spot on the motherboard. CPU stands for Central Processing Unit.",
    whatItDoes:
      "The CPU follows the instructions in your apps and games. It does billions of tiny math steps every second. Almost everything the computer does goes through the CPU.",
    facts: [
      "Its speed is measured in gigahertz (GHz). 1 GHz means a billion steps each second.",
      "It has “cores.” More cores let it do more jobs at the same time.",
      "It gets hot, so it needs a cooler on top.",
      "Intel and AMD are two companies that make CPUs.",
    ],
    analogy: "It's like the brain. It makes the decisions and does the thinking for the whole computer.",
  },
  {
    id: "ram",
    name: "RAM (Memory)",
    category: "Core",
    tagline: "Short-term memory for what you're using right now.",
    sketchfabId: "ab2b1c25c31b44c1a757911734bdf942",
    credit: "RAM Stick by Diego G.",
    creditUrl: "https://sketchfab.com/3d-models/random-access-memory-ram-stick-pc-ab2b1c25c31b44c1a757911734bdf942",
    whatIsIt:
      "RAM is a thin stick that clicks into the motherboard. RAM stands for Random Access Memory.",
    whatItDoes:
      "RAM holds the apps and files you are using right now. This lets the CPU grab them super fast. More RAM means you can run more things at once without slowing down.",
    facts: [
      "It is measured in gigabytes (GB), like 8GB or 16GB.",
      "It is very fast, but it forgets everything when the power goes off.",
      "Storage is different: RAM is for right now, storage keeps things forever.",
      "Adding more RAM helps the computer do many things at once.",
    ],
    analogy: "It's like the top of your desk. A bigger desk lets you keep more papers open while you work.",
  },
  {
    id: "gpu",
    name: "GPU (Graphics Card)",
    category: "Core",
    tagline: "Draws the pictures you see on the screen.",
    sketchfabId: "8b947ee1bf7a4e3d8ffa1c24893ac160",
    credit: "GeForce RTX 3080 Graphics Card by _surovic_",
    creditUrl: "https://sketchfab.com/3d-models/geforce-rtx-3080-graphics-card-8b947ee1bf7a4e3d8ffa1c24893ac160",
    whatIsIt:
      "The GPU is a big part with its own chip and fans. It plugs into a long slot on the motherboard. GPU stands for Graphics Processing Unit.",
    whatItDoes:
      "The GPU makes all the pictures, videos, and 3D graphics you see. It can do lots of small jobs at the same time, which makes games and videos look smooth.",
    facts: [
      "It has its own memory, called VRAM, just for pictures.",
      "It is super important for gaming, video editing, and 3D art.",
      "It is often the biggest and priciest part in a gaming computer.",
      "NVIDIA and AMD are two companies that make GPUs.",
    ],
    analogy: "It's like a fast artist who paints every picture on the screen many times each second.",
  },
  {
    id: "storage",
    name: "Storage (SSD / Hard Drive)",
    category: "Core",
    tagline: "Saves your files, even when the power is off.",
    sketchfabId: "bdd5fd67a7674359ab8648204b5c0575",
    credit: "Storage (SSD, HDD, M.2) by Vivien Deroche",
    creditUrl: "https://sketchfab.com/3d-models/storage-ssd-hdd-m2-bdd5fd67a7674359ab8648204b5c0575",
    whatIsIt:
      "Storage is where the computer keeps your files and programs for good. The two main kinds are the SSD (newer and fast) and the HDD (an older spinning hard drive).",
    whatItDoes:
      "Storage remembers everything, even after you shut down. When you save a photo or install a game, it goes onto your storage drive.",
    facts: [
      "It is measured in gigabytes (GB) and terabytes (TB). 1 TB is about 1,000 GB.",
      "An SSD has no moving parts and is much faster than a hard drive.",
      "An HDD uses spinning disks inside and usually costs less.",
      "Your operating system, like Windows, lives on the storage drive.",
    ],
    analogy: "It's like a filing cabinet. It keeps all your stuff safe until you need it again.",
  },
  {
    id: "psu",
    name: "Power Supply (PSU)",
    category: "Core",
    tagline: "Gives clean power to every part.",
    sketchfabId: "69ccd1be3a77497cb2acc9e39e7c52b3",
    credit: "PSU Power Supply Unit by Groovex",
    creditUrl: "https://sketchfab.com/3d-models/psu-power-supply-unit-69ccd1be3a77497cb2acc9e39e7c52b3",
    whatIsIt:
      "The PSU is a metal box where the power cord from the wall plugs in. PSU stands for Power Supply Unit.",
    whatItDoes:
      "Wall power is too strong for computer parts. The PSU changes it into the gentler power the parts need. Then it sends the right amount of power to each part through cables.",
    facts: [
      "Its power is measured in watts (W). A bigger computer needs more watts.",
      "It changes wall power (called AC) into computer power (called DC).",
      "It has its own fan to stay cool.",
      "A cheap or broken PSU can damage other parts, so quality matters.",
    ],
    analogy: "It's like the heart. It pumps the right amount of power to every part, like a heart pumps blood.",
  },
  {
    id: "case",
    name: "Case (Tower)",
    category: "Core",
    tagline: "The box that holds and protects the parts.",
    sketchfabId: "5f9261fef2874bf9ae39dd0f4029e978",
    credit: "Gaming PC Case by dylanheyes",
    creditUrl: "https://sketchfab.com/3d-models/gaming-pc-case-5f9261fef2874bf9ae39dd0f4029e978",
    whatIsIt:
      "The case (also called the tower) is the box that all the other parts go inside.",
    whatItDoes:
      "It holds every part in place and keeps them safe from dust and bumps. It also helps air flow through to keep the parts cool. The power button and front USB plugs are on the case.",
    facts: [
      "It comes in sizes like full tower (big), mid tower, and small.",
      "It has spots to screw in the motherboard, drives, and fans.",
      "Good airflow through the case keeps everything cooler.",
      "Many cases have a clear side so you can see the parts inside.",
    ],
    analogy: "It's like your skeleton and skin. It holds everything together and keeps it protected.",
  },
  {
    id: "monitor",
    name: "Monitor",
    category: "Peripheral",
    tagline: "The screen that shows you everything.",
    sketchfabId: "761f32dd82514297b432748539cafd6e",
    credit: "Monitor by leomartini7",
    creditUrl: "https://sketchfab.com/3d-models/monitor-761f32dd82514297b432748539cafd6e",
    whatIsIt:
      "The monitor is the screen, or display. It is an output device, which means it shows you things.",
    whatItDoes:
      "It takes the pictures the GPU makes and shows them so you can see what the computer is doing. Everything you read, watch, and play shows up here.",
    facts: [
      "Resolution (like 1080p or 4K) is how many tiny dots, called pixels, it can show.",
      "Refresh rate (in Hz) is how many times the picture updates each second.",
      "It is an output device, so it sends information out to you.",
      "It plugs into the GPU with a cable like HDMI or DisplayPort.",
    ],
    analogy: "It's like a window. It lets you see what is happening inside the computer.",
  },
  {
    id: "keyboard",
    name: "Keyboard",
    category: "Peripheral",
    tagline: "How you type letters and commands.",
    sketchfabId: "95d050e7a5954ff6ac7fbe4ac5301b3c",
    credit: "Mechanical Keyboard by Flexryhe",
    creditUrl: "https://sketchfab.com/3d-models/mechanical-keyboard-95d050e7a5954ff6ac7fbe4ac5301b3c",
    whatIsIt:
      "The keyboard is the set of keys you press to type. It is an input device, which means it sends information into the computer.",
    whatItDoes:
      "Each key you press sends a signal to the computer. It tells the computer which letter, number, or command you want. It is the main way to type words.",
    facts: [
      "It is an input device, so it sends information into the computer.",
      "It plugs in with a USB cable or connects without wires (Bluetooth).",
      "A “mechanical” keyboard has a tiny spring under each key.",
      "Keys like Shift, Ctrl, and Enter change what the other keys do.",
    ],
    analogy: "It's like your hands telling the computer exactly what you want, in words.",
  },
  {
    id: "mouse",
    name: "Mouse",
    category: "Peripheral",
    tagline: "Points, clicks, and picks things.",
    sketchfabId: "4a6e2b1cf5d54ed5b97da093ed1e74a4",
    credit: "Computer mouse by kubassa",
    creditUrl: "https://sketchfab.com/3d-models/computer-mouse-4a6e2b1cf5d54ed5b97da093ed1e74a4",
    whatIsIt:
      "The mouse is a small device you slide on a desk. It moves the pointer (the little arrow) on the screen. It is also an input device.",
    whatItDoes:
      "Moving the mouse moves the arrow on the screen. Pressing the buttons lets you click, pick, and drag things. A sensor on the bottom tracks how you move it.",
    facts: [
      "It is an input device, so it sends information into the computer.",
      "A light sensor on the bottom tracks its movement.",
      "It usually has a left button, a right button, and a scroll wheel.",
      "It can have a wire (USB) or be wireless.",
    ],
    analogy: "It's like your finger pointing at exactly what you want on the screen.",
  },
  {
    id: "headset",
    name: "Headset / Speakers",
    category: "Peripheral",
    tagline: "Lets you hear, and talk too.",
    sketchfabId: "8a8ea478c4ec40bfad58f9e214177bdc",
    credit: "Gaming Headset by YarikLegendary",
    creditUrl: "https://sketchfab.com/3d-models/gaming-headset-8a8ea478c4ec40bfad58f9e214177bdc",
    whatIsIt:
      "Speakers and headphones let you hear sound. A headset is headphones with a microphone added on.",
    whatItDoes:
      "Speakers and headphones turn signals from the computer into sound you can hear, like music and game audio. The microphone is an input device that lets you talk to other people.",
    facts: [
      "Speakers and headphones are output devices. They send sound out to you.",
      "A microphone is an input device. It sends your voice into the computer.",
      "They connect with a 3.5mm plug, USB, or Bluetooth.",
      "A headset is just headphones and a microphone joined together.",
    ],
    analogy: "Speakers are like the computer's voice, and the microphone is like its ears.",
  },
  {
    id: "cpu-cooler",
    name: "CPU Cooler",
    category: "Cooling & Extras",
    tagline: "Keeps the CPU from getting too hot.",
    sketchfabId: "672a0a74a98c452a862016bee99f3579",
    credit: "CPU Cooler by Fochdog",
    creditUrl: "https://sketchfab.com/3d-models/cpu-cooler-672a0a74a98c452a862016bee99f3579",
    whatIsIt:
      "The CPU cooler is a chunk of metal with a fan (or liquid) that sits right on top of the CPU.",
    whatItDoes:
      "The CPU gets very hot while it works. The cooler pulls that heat away and blows it out. This keeps the CPU at a safe temperature so it doesn't slow down or get damaged.",
    facts: [
      "It uses metal fins and a fan to carry heat away from the CPU.",
      "A goo called “thermal paste” helps heat move from the CPU into the cooler.",
      "Some coolers use liquid in tubes instead of just a fan.",
      "Without a cooler, a CPU could overheat in just seconds.",
    ],
    analogy: "It's like sweating and standing in front of a fan to cool off on a hot day.",
  },
  {
    id: "case-fan",
    name: "Case Fans",
    category: "Cooling & Extras",
    tagline: "Move cool air through the computer.",
    sketchfabId: "5360bd331c5848eeb9338b4f894e78e5",
    credit: "Computer fan by Temoor",
    creditUrl: "https://sketchfab.com/3d-models/computer-fan-5360bd331c5848eeb9338b4f894e78e5",
    whatIsIt:
      "Case fans are the spinning fans attached to the walls of the case.",
    whatItDoes:
      "They keep air moving. Some fans pull cool air in from outside. Others push warm air out. This keeps fresh, cool air flowing over the hot parts.",
    facts: [
      "An intake fan pulls cool air in. An exhaust fan pushes hot air out.",
      "They are measured in millimeters (mm), like 120mm or 140mm.",
      "More fans usually means better cooling and quieter parts.",
      "Many fans have colorful LED lights.",
    ],
    analogy: "It's like opening windows on both sides of a room to make a cool breeze.",
  },
  {
    id: "network-card",
    name: "Network Card (NIC)",
    category: "Cooling & Extras",
    tagline: "Connects the computer to the internet.",
    sketchfabId: "191c8ad40de2430980b879615aa0d2e3",
    credit: "Network Interface Card by ARComputerFundamentals",
    creditUrl: "https://sketchfab.com/3d-models/network-interface-card-191c8ad40de2430980b879615aa0d2e3",
    whatIsIt:
      "The network card connects your computer to other computers and the internet. It can use a cable or Wi-Fi. NIC stands for Network Interface Card.",
    whatItDoes:
      "It sends and receives information between your computer and the internet. A wired card uses an Ethernet cable. A wireless card uses radio signals (Wi-Fi).",
    facts: [
      "It can be built into the motherboard or added as a separate card.",
      "A wired card plugs in an Ethernet cable (the plug is called RJ45).",
      "A wireless card uses Wi-Fi and often has small antennas.",
      "Every network card has its own ID number called a MAC address.",
    ],
    analogy: "It's like a mailbox and phone line. It lets your computer send and get messages.",
  },
];
