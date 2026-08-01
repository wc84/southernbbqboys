/**
 * Shared menu / package / gallery data. Both concepts read from here so
 * a copy change lands in both designs at once.
 */

export type Cut = {
  name: string
  desc: string
  price: string
  unit: string
  tag?: string
  group: "pit" | "kitchen"
}

export const cuts: Cut[] = [
  {
    name: "Post Oak Brisket",
    desc: "Prime packer, salt and pepper only, fourteen hours. Sliced lean or fatty, your call.",
    price: "$34",
    unit: "per lb",
    group: "pit",
  },
  {
    name: "Burnt Ends",
    desc: "The point, cubed and sent back to the fire with a black pepper glaze.",
    price: "$38",
    unit: "per lb",
    tag: "Limited",
    group: "pit",
  },
  {
    name: "St. Louis Ribs",
    desc: "Trimmed spare ribs, dry rub, finished over cherry wood.",
    price: "$32",
    unit: "per rack",
    group: "pit",
  },
  {
    name: "Pulled Pork Shoulder",
    desc: "Twelve hours on hickory, pulled by hand, tossed in its own drippings.",
    price: "$22",
    unit: "per lb",
    group: "pit",
  },
  {
    name: "Half Chicken",
    desc: "Brined overnight, crisp skin, white sauce on the side.",
    price: "$14",
    unit: "each",
    group: "pit",
  },
  {
    name: "White Cheddar Macaroni",
    desc: "Baked under a cracked pepper crust. Feeds twelve.",
    price: "$46",
    unit: "half pan",
    group: "kitchen",
  },
  {
    name: "Collards & Pork Belly",
    desc: "Braised in pot likker with cider vinegar and a little heat.",
    price: "$42",
    unit: "half pan",
    group: "kitchen",
  },
  {
    name: "Burnt End Baked Beans",
    desc: "Molasses, brown sugar, and whatever comes off the point that day.",
    price: "$44",
    unit: "half pan",
    group: "kitchen",
  },
  {
    name: "Vinegar Slaw",
    desc: "No mayonnaise. Sharp, cold, there to cut the fat.",
    price: "$34",
    unit: "half pan",
    group: "kitchen",
  },
  {
    name: "Skillet Cornbread",
    desc: "Twelve wedges, cast iron, honey butter served warm.",
    price: "$28",
    unit: "per skillet",
    group: "kitchen",
  },
]

export type Pkg = {
  no: string
  name: string
  audience: string
  price: string
  per: string
  features: string[]
  featured?: boolean
  flag?: string
}

export const packages: Pkg[] = [
  {
    no: "NO. 01",
    name: "The Backyard",
    audience: "25 to 60 guests",
    price: "21",
    per: "Per guest",
    features: [
      "Two meats",
      "Two sides",
      "Buns, pickles, onions",
      "Three house sauces",
      "Drop-off service",
    ],
  },
  {
    no: "NO. 02",
    name: "The Pit Boss",
    audience: "40 to 150 guests",
    price: "34",
    per: "Per guest",
    featured: true,
    flag: "Most booked",
    features: [
      "Brisket, ribs, and pulled pork",
      "Three sides",
      "Skillet cornbread",
      "Chafing setup and serving staff",
      "Banana pudding for the table",
    ],
  },
  {
    no: "NO. 03",
    name: "The Whole Hog",
    audience: "100 guests and up",
    price: "48",
    per: "Per guest",
    features: [
      "Whole hog, cooked on site",
      "Brisket and burnt ends",
      "Four sides plus dessert",
      "Two pitmasters on site",
      "Carving station and full service",
    ],
  },
]

export const steps = [
  {
    n: "01",
    title: "Pick a package",
    body: "Choose a per-guest package or build a custom order off the price sheet.",
  },
  {
    n: "02",
    title: "Date and headcount",
    body: "Give us the count and the address. Availability confirms on the spot.",
  },
  {
    n: "03",
    title: "Pay by card",
    body: "Secure checkout. Your date locks the moment the payment clears.",
  },
  {
    n: "04",
    title: "We show up early",
    body: "Delivery, setup, serving ware included. We break it all down after.",
  },
]

export type GalleryShot = {
  src: string
  alt: string
  caption: string
  frame: string
}

/**
 * Placeholder photography (Unsplash). Swap `src` for the real shoot.
 * `ImageHoverReveal` renders these grayscale and wipes in full colour on
 * hover, so the palette stays black/white/red until the visitor touches it.
 */
const UNSPLASH = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`

export const gallery: GalleryShot[] = [
  {
    src: UNSPLASH("photo-1544025162-d76694265947"),
    alt: "Rack of smoked ribs resting on the pit",
    caption: "St. Louis ribs, cherry wood finish",
    frame: "Frame 01",
  },
  {
    src: UNSPLASH("photo-1555939594-58d7cb561ad1"),
    alt: "Meat searing over open flame",
    caption: "Fourteen hours in, lid up",
    frame: "Frame 02",
  },
  {
    src: UNSPLASH("photo-1529193591184-b1d58069ecdd"),
    alt: "Pulled pork sandwich piled high",
    caption: "Shoulder, pulled by hand",
    frame: "Frame 03",
  },
  {
    src: UNSPLASH("photo-1600891964092-4316c288032e"),
    alt: "Sliced beef on a wooden board",
    caption: "Brisket on butcher paper",
    frame: "Frame 04",
  },
  {
    src: UNSPLASH("photo-1558030006-450675393462"),
    alt: "Grilled chicken and vegetables plated",
    caption: "Half chicken, white sauce",
    frame: "Frame 05",
  },
  {
    src: UNSPLASH("photo-1607013251379-e6eecfffe234"),
    alt: "Barbecue spread laid out on a table",
    caption: "The full spread at an event",
    frame: "Frame 06",
  },
]

export const marqueeItems = [
  "Minimum 25 guests",
  "72 hours notice",
  "Delivery & setup included",
  "Fort Lauderdale · Hollywood · Pompano Beach",
  "Whole hog on site",
]
