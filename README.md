# What's in a Computer? — A Classroom Webquest

An interactive webquest that teaches students the parts of a computer. Each part
has its own page with a spinnable **3D model**, a plain-language explanation, key
facts, and an everyday analogy. Built for middle-school students.

**▶ Live site:** https://perkinscole.github.io/computerpartsquest/

---

## What's included

- **Homepage** (`index.html`) — an interactive 3D computer to explore, plus a grid
  of all the parts grouped into three sections.
- **Part pages** (`part.html`) — one page per component, with a 3D model, "What is
  it?", "What does it do?", "Key facts", and "Think of it like…".
- **Printable worksheet** (`worksheet.html`) — a question sheet students fill in
  while exploring the site. Click **Print / Save as PDF** at the top. Free for any
  teacher to print and use.

### The 14 parts
| Inside the box (Core) | Outside the box (Peripherals) | Cooling & Extras |
| --- | --- | --- |
| Motherboard, CPU, RAM, GPU, Storage, Power Supply, Case | Monitor, Keyboard, Mouse, Headset/Speakers | CPU Cooler, Case Fans, Network Card |

---

## How students use it
1. Open the live site and spin the 3D computer on the homepage.
2. Click any part to open its page.
3. Drag the model to rotate it, scroll/pinch to zoom.
4. Read the sections and answer the matching questions on the printed worksheet.

---

## For teachers: editing the content

You don't need to touch the page layout to change the words — almost everything
lives in two easy-to-read files.

- **Part info & 3D models →** `parts.js`
  Each part is an entry with its name, descriptions, key facts, analogy, and a
  `sketchfabId`. To **swap a 3D model**, find any model on
  [Sketchfab](https://sketchfab.com), copy the code at the end of its URL
  (`sketchfab.com/3d-models/name-THIS-PART`), and paste it in as the `sketchfabId`.
  (Use models marked "Download Free 3D model" — they're embeddable.)

- **Worksheet questions →** `worksheet.html`
  Questions are in a clearly-labeled `QUESTIONS` list near the bottom. Edit, add,
  or remove freely; part names and order come automatically from `parts.js`.

- **Colors & fonts →** `styles.css`

No build step or frameworks — just plain HTML, CSS, and JavaScript. To preview
locally, open `index.html` in a browser (the 3D models need an internet
connection).

---

## Publishing updates
This repo is hosted with **GitHub Pages**. After editing, run:

```bash
git add -A
git commit -m "describe your change"
git push
```

The live site rebuilds automatically in about a minute.

---

## Credits
3D models are embedded from creators on [Sketchfab](https://sketchfab.com); each
part page links to its model's original author. Made as a free classroom resource.
