// Data for the "What's in a Computer?" webquest.
// Each part has a Sketchfab 3D model (real, embeddable models found on sketchfab.com).
// To swap a model: replace `sketchfabId` with the hash at the end of any Sketchfab
// model URL (e.g. sketchfab.com/3d-models/name-THIS_PART) and update the credit.

const PARTS = [
  {
    id: "motherboard",
    name: "Motherboard",
    category: "Core",
    tagline: "The board that connects everything together.",
    sketchfabId: "3bc94057328243d4b341a55f59160f8a",
    credit: "MotherBoard + Components by Daniel Cardona",
    creditUrl: "https://sketchfab.com/3d-models/motherboard-components-3bc94057328243d4b341a55f59160f8a",
    whatIsIt:
      "The motherboard is the large, flat circuit board that everything else in the computer plugs into. If the computer were a city, the motherboard would be the roads and power lines that connect every building.",
    whatItDoes:
      "It lets all the parts talk to each other and share power. The CPU, RAM, graphics card, and storage drives all connect to slots and sockets on the motherboard, and tiny copper pathways (called traces) carry data and electricity between them.",
    facts: [
      "Holds the CPU socket, RAM slots, and expansion (PCIe) slots.",
      "Comes in sizes like ATX (large) and Micro-ATX (smaller).",
      "Contains the chipset, which controls how parts communicate.",
      "Has ports on the back for USB, monitors, network cables, and audio.",
    ],
    analogy: "Think of it as the nervous system or the central hub that links the whole computer.",
  },
  {
    id: "cpu",
    name: "CPU (Processor)",
    category: "Core",
    tagline: "The 'brain' that does the thinking.",
    sketchfabId: "efb6b95b255c4a37a9661df178ea3bb3",
    credit: "PC CPU processor by apleesee",
    creditUrl: "https://sketchfab.com/3d-models/pc-cpu-processor-efb6b95b255c4a37a9661df178ea3bb3",
    whatIsIt:
      "CPU stands for Central Processing Unit. It is a small square chip, usually about the size of a postage stamp, that sits in a socket on the motherboard.",
    whatItDoes:
      "The CPU carries out the instructions that make up every program. It does billions of tiny calculations every second — adding numbers, comparing values, and moving data around. Almost everything the computer does passes through the CPU.",
    facts: [
      "Speed is measured in gigahertz (GHz) — billions of cycles per second.",
      "Modern CPUs have multiple 'cores' so they can do many jobs at once.",
      "Gets hot when working hard, so it needs a cooler on top of it.",
      "Made by companies like Intel and AMD.",
    ],
    analogy: "It's the brain of the computer — it makes the decisions and does the math.",
  },
  {
    id: "ram",
    name: "RAM (Memory)",
    category: "Core",
    tagline: "Short-term memory for things in use right now.",
    sketchfabId: "ab2b1c25c31b44c1a757911734bdf942",
    credit: "RAM Stick by Diego G.",
    creditUrl: "https://sketchfab.com/3d-models/random-access-memory-ram-stick-pc-ab2b1c25c31b44c1a757911734bdf942",
    whatIsIt:
      "RAM stands for Random Access Memory. It comes as thin sticks that snap into slots on the motherboard, right next to the CPU.",
    whatItDoes:
      "RAM holds the programs and files the computer is using at this very moment so the CPU can reach them almost instantly. The more RAM you have, the more things you can run at the same time without slowing down.",
    facts: [
      "Measured in gigabytes (GB) — common amounts are 8GB, 16GB, or 32GB.",
      "Very fast, but it forgets everything when the power turns off.",
      "Different from storage: RAM is temporary, storage is permanent.",
      "Adding more RAM helps with multitasking and big programs.",
    ],
    analogy: "Like a desk: a bigger desk lets you keep more papers (tasks) open at once.",
  },
  {
    id: "gpu",
    name: "GPU (Graphics Card)",
    category: "Core",
    tagline: "Draws the images you see on screen.",
    sketchfabId: "8b947ee1bf7a4e3d8ffa1c24893ac160",
    credit: "GeForce RTX 3080 Graphics Card by _surovic_",
    creditUrl: "https://sketchfab.com/3d-models/geforce-rtx-3080-graphics-card-8b947ee1bf7a4e3d8ffa1c24893ac160",
    whatIsIt:
      "GPU stands for Graphics Processing Unit. The graphics card is a large component with its own chip and fans that plugs into a long slot on the motherboard.",
    whatItDoes:
      "The GPU creates all the images, video, and 3D graphics shown on the monitor. It is built to do many simple calculations at the same time, which makes it great for games, video editing, and 3D design.",
    facts: [
      "Has its own memory (VRAM) just for graphics.",
      "Essential for gaming, video editing, and 3D modeling.",
      "Often the largest and most expensive part in a gaming PC.",
      "Made by companies like NVIDIA and AMD.",
    ],
    analogy: "Like an artist who paints every frame on the screen, fast enough to look smooth.",
  },
  {
    id: "storage",
    name: "Storage (SSD / Hard Drive)",
    category: "Core",
    tagline: "Where files are kept, even when powered off.",
    sketchfabId: "bdd5fd67a7674359ab8648204b5c0575",
    credit: "Storage (SSD, HDD, M.2) by Vivien Deroche",
    creditUrl: "https://sketchfab.com/3d-models/storage-ssd-hdd-m2-bdd5fd67a7674359ab8648204b5c0575",
    whatIsIt:
      "Storage is where the computer keeps files, programs, and the operating system permanently. The two main types are the SSD (Solid-State Drive) and the older HDD (Hard Disk Drive).",
    whatItDoes:
      "Unlike RAM, storage remembers everything even after the computer is turned off. When you save a document or install a game, it goes onto your storage drive.",
    facts: [
      "Measured in gigabytes (GB) and terabytes (TB).",
      "SSDs have no moving parts and are much faster than hard drives.",
      "HDDs use spinning magnetic disks and are usually cheaper per GB.",
      "The operating system (like Windows) lives on the storage drive.",
    ],
    analogy: "Like a filing cabinet: it keeps your stuff safe until you need it again.",
  },
  {
    id: "psu",
    name: "Power Supply (PSU)",
    category: "Core",
    tagline: "Feeds clean power to every part.",
    sketchfabId: "69ccd1be3a77497cb2acc9e39e7c52b3",
    credit: "PSU Power Supply Unit by Groovex",
    creditUrl: "https://sketchfab.com/3d-models/psu-power-supply-unit-69ccd1be3a77497cb2acc9e39e7c52b3",
    whatIsIt:
      "PSU stands for Power Supply Unit. It is the metal box, usually at the bottom or top of the case, where the power cord from the wall plugs in.",
    whatItDoes:
      "The PSU takes the high-voltage AC power from the wall outlet and converts it into the lower-voltage DC power that computer parts need. It then sends the right amount of power to the motherboard, GPU, and drives through bundles of cables.",
    facts: [
      "Rated in watts (W) — a bigger PC needs more watts.",
      "Converts AC (wall) power into DC (computer) power.",
      "Has its own cooling fan to stay safe.",
      "A bad PSU can damage other parts, so quality matters.",
    ],
    analogy: "Like the heart pumping the right amount of 'blood' (power) to every organ.",
  },
  {
    id: "case",
    name: "Case (Tower)",
    category: "Core",
    tagline: "The shell that holds and protects everything.",
    sketchfabId: "5f9261fef2874bf9ae39dd0f4029e978",
    credit: "Gaming PC Case by dylanheyes",
    creditUrl: "https://sketchfab.com/3d-models/gaming-pc-case-5f9261fef2874bf9ae39dd0f4029e978",
    whatIsIt:
      "The case (also called the tower or chassis) is the metal-and-plastic box that all the other parts are mounted inside.",
    whatItDoes:
      "It holds every component in place, protects them from dust and damage, and guides airflow so the parts stay cool. It also gives you the front-panel power button, USB ports, and headphone jacks.",
    facts: [
      "Comes in sizes: full tower, mid tower, and small form factor.",
      "Has mounting points for the motherboard, drives, and fans.",
      "Good airflow through the case keeps everything cooler.",
      "Many cases have a clear side panel to show off the parts.",
    ],
    analogy: "Like the body or skeleton that holds all the organs together and keeps them safe.",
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
      "The monitor is the screen, or display. It is an output device, meaning it shows you information rather than putting information in.",
    whatItDoes:
      "It takes the picture created by the GPU and displays it so you can see what the computer is doing. Everything you read, watch, or play appears here.",
    facts: [
      "Resolution (like 1080p or 4K) is how many pixels it shows.",
      "Refresh rate (in Hz) is how many times the image updates per second.",
      "It is an output device — it shows information to the user.",
      "Connects to the GPU with cables like HDMI or DisplayPort.",
    ],
    analogy: "Like a window that lets you see what is happening inside the computer.",
  },
  {
    id: "keyboard",
    name: "Keyboard",
    category: "Peripheral",
    tagline: "How you type words and commands.",
    sketchfabId: "95d050e7a5954ff6ac7fbe4ac5301b3c",
    credit: "Mechanical Keyboard by Flexryhe",
    creditUrl: "https://sketchfab.com/3d-models/mechanical-keyboard-95d050e7a5954ff6ac7fbe4ac5301b3c",
    whatIsIt:
      "The keyboard is the set of buttons (keys) you press to type. It is an input device, meaning it sends information into the computer.",
    whatItDoes:
      "Each key you press sends a signal to the computer telling it which letter, number, or command you want. It is the main way people enter text.",
    facts: [
      "It is an input device — it sends information to the computer.",
      "Connects by USB cable or wirelessly (Bluetooth).",
      "'Mechanical' keyboards use a spring switch under each key.",
      "Special keys like Shift, Ctrl, and Enter change what other keys do.",
    ],
    analogy: "Like your mouth and hands telling the computer exactly what you want in words.",
  },
  {
    id: "mouse",
    name: "Mouse",
    category: "Peripheral",
    tagline: "Points, clicks, and selects.",
    sketchfabId: "4a6e2b1cf5d54ed5b97da093ed1e74a4",
    credit: "Computer mouse by kubassa",
    creditUrl: "https://sketchfab.com/3d-models/computer-mouse-4a6e2b1cf5d54ed5b97da093ed1e74a4",
    whatIsIt:
      "The mouse is a small device you slide across a desk to move the pointer (cursor) on the screen. It is also an input device.",
    whatItDoes:
      "Moving the mouse moves the on-screen pointer, and pressing its buttons lets you click, select, and drag things. A sensor on the bottom tracks how the mouse moves.",
    facts: [
      "It is an input device — it sends information to the computer.",
      "Uses an optical or laser sensor to track movement.",
      "Usually has a left button, right button, and a scroll wheel.",
      "Can be wired (USB) or wireless.",
    ],
    analogy: "Like your finger pointing at exactly what you want on the screen.",
  },
  {
    id: "headset",
    name: "Headset / Speakers",
    category: "Peripheral",
    tagline: "Lets you hear (and sometimes speak).",
    sketchfabId: "8a8ea478c4ec40bfad58f9e214177bdc",
    credit: "Gaming Headset by YarikLegendary",
    creditUrl: "https://sketchfab.com/3d-models/gaming-headset-8a8ea478c4ec40bfad58f9e214177bdc",
    whatIsIt:
      "Speakers and headsets are output devices for sound. A headset is a pair of headphones with a microphone attached.",
    whatItDoes:
      "Speakers and headphones turn electrical signals from the computer into sound you can hear, like music, voices, and game audio. The microphone on a headset is an input device that lets you talk to others.",
    facts: [
      "Speakers and headphones are output devices (sound out).",
      "A microphone is an input device (sound in).",
      "Connect by a 3.5mm audio jack, USB, or Bluetooth.",
      "A headset combines headphones and a microphone in one.",
    ],
    analogy: "Like the computer's voice (speakers) and ears (microphone).",
  },
  {
    id: "cpu-cooler",
    name: "CPU Cooler",
    category: "Cooling & Extras",
    tagline: "Keeps the processor from overheating.",
    sketchfabId: "672a0a74a98c452a862016bee99f3579",
    credit: "CPU Cooler by Fochdog",
    creditUrl: "https://sketchfab.com/3d-models/cpu-cooler-672a0a74a98c452a862016bee99f3579",
    whatIsIt:
      "The CPU cooler is a metal heatsink with a fan (or liquid cooler) that sits directly on top of the CPU.",
    whatItDoes:
      "The CPU gets very hot while it works. The cooler pulls that heat away from the chip and blows it out of the case, keeping the CPU at a safe temperature so it doesn't slow down or get damaged.",
    facts: [
      "Uses metal fins and a fan to move heat away from the CPU.",
      "'Thermal paste' helps heat move from the CPU into the cooler.",
      "Some use liquid in tubes instead of just air.",
      "Without it, a CPU could overheat in seconds.",
    ],
    analogy: "Like sweating and a fan working together to cool you down on a hot day.",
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
      "Case fans are the spinning fans mounted to the walls of the computer case.",
    whatItDoes:
      "They create airflow through the case: some fans pull cool air in from outside, and others push warm air out. This keeps fresh, cool air moving over all the hot parts.",
    facts: [
      "Intake fans bring cool air in; exhaust fans push hot air out.",
      "Measured in millimeters (like 120mm or 140mm).",
      "More fans usually means better cooling and quieter parts.",
      "Many have LED lights for looks.",
    ],
    analogy: "Like opening windows on both sides of a room to create a cool breeze.",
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
      "NIC stands for Network Interface Card. It is the part that lets a computer join a network and reach the internet, either through an Ethernet cable or Wi-Fi.",
    whatItDoes:
      "It sends and receives data between your computer and other computers or the internet. A wired NIC uses an Ethernet cable, while a wireless one uses radio signals (Wi-Fi).",
    facts: [
      "Can be built into the motherboard or added as a separate card.",
      "Wired NICs use an Ethernet (RJ45) cable port.",
      "Wireless NICs use Wi-Fi and often have small antennas.",
      "Every NIC has a unique address called a MAC address.",
    ],
    analogy: "Like a mailbox and phone line that let your computer send and receive messages.",
  },
];
