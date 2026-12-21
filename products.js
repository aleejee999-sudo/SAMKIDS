const STORE = {
  name: "SAMKIDS",
  phone: "923143280034",          // WhatsApp ke liye (92 se shuru, bina 0)
  phoneShow: "0314 3280034",
  email: "alee.jee999@gmail.com",
  currency: "Rs.",
  deliveryFee: 250,               // delivery charges
  freeDeliveryAbove: 3000,        // is se upar delivery free
  formspree: ""                   // email notification: formspree.io se ID lekar yahan likhein (jaise "xabcdefg")
};

// To add a new category: add one line here and copy any category page file with the same slug
const CATEGORIES = [
  { slug: "newborn",     name: "New Born",    emoji: "🍼", file: "newborn.html" },
  { slug: "baby-girls",  name: "Baby Girls",  emoji: "🎀", file: "baby-girls.html" },
  { slug: "baby-boys",   name: "Baby Boys",   emoji: "👔", file: "baby-boys.html" },
  { slug: "toys",        name: "Toys",        emoji: "🧸", file: "toys.html" },
  { slug: "accessories", name: "Accessories", emoji: "🧦", file: "accessories.html" }
];

/* Product format:
   id: unique number | cat: category slug | name | price (original)
   salePrice: discounted price (0 if no discount) | badge: "NEW" or ""
   inStock: true/false (false shows Out of Stock on the card) | images: 1 to 3 photos | desc */
const PRODUCTS = [
  { id:1, cat:"newborn", name:"Soft Cotton Newborn Set (3 pcs)", price:1800, salePrice:1450, badge:"NEW", inStock:true,
    images:["https://placehold.co/600x600/CFEFE3/2B6B5A?text=Newborn+Set","https://placehold.co/600x600/FFE3D1/8A4B2A?text=Back+View","https://placehold.co/600x600/FFF3C4/7A6A1E?text=Detail"],
    desc:"100% soft cotton for ages 0-6 months. Gentle on delicate skin and comfortable all day." },
  { id:2, cat:"baby-girls", name:"Floral Frock with Headband", price:2400, salePrice:0, badge:"NEW", inStock:true,
    images:["https://placehold.co/600x600/FFD9E4/8A2D4F?text=Girls+Frock"],
    desc:"Beautiful floral frock with a matching headband." },
  { id:3, cat:"baby-boys", name:"Denim Dungaree Set", price:2900, salePrice:2300, badge:"", inStock:true,
    images:["https://placehold.co/600x600/D6E6FF/2D4F8A?text=Boys+Dungaree"],
    desc:"Durable and stylish set for everyday wear." },
  { id:4, cat:"toys", name:"Rainbow Stacking Rings", price:950, salePrice:0, badge:"", inStock:false,
    images:["https://placehold.co/600x600/FFF3C4/7A6A1E?text=Stacking+Rings"],
    desc:"Safe, colorful rings that support early development." },
  { id:5, cat:"accessories", name:"Anti-Slip Baby Socks (Pack of 4)", price:600, salePrice:480, badge:"", inStock:true,
    images:["https://placehold.co/600x600/E6DDFB/4B3A8A?text=Baby+Socks"],
    desc:"Soft cotton socks with a non-slip grip." },
  { id:6, cat:"newborn", name:"Cozy Swaddle Wrap", price:1200, salePrice:0, badge:"NEW", inStock:true,
    images:["https://placehold.co/600x600/CFEFE3/2B6B5A?text=Swaddle"],
    desc:"Light and soft wrap for newborn babies." },
    { id:7, cat:"newborn", name:"AYRA 3-Suit Newborn Fleece Set with Matching Caps (3-Pack) —", price:699, salePrice:0, badge:"NEW", inStock:true,
    images:["images/3suit-packet-zero.webp","images/3-suit-packet-zero2.webp"],
    desc:"Made from soft, warm fleece, the AYRA Newborn 3-Suit Set is ideal for everyday wear and colder weather. This baby fleece suit pack of 3 includes three patterned suits in mint blue, pastel pink, and cream, each paired with a matching cap. Easy snap-button fronts and gentle fabric keep newborns comfortable a practical choice for home wear or a newborn gift set." },
];