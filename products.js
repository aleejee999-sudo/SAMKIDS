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
      { id:8, cat:"baby-girls", name:"SamKids Baby Girl Luxury Striped Velvet & Fur Winter 2-Piece Suit – Warm Frock & Trouser Set (Sizes S, M, L | Age 1–5 Years)", price:1895, salePrice:1395, badge:"", inStock:true,
    images:["images/1797924973888.webp","images/1797925351619(1).webp","images/1797925384260.webp"],
    sizes:["size","S.M.L","1year to 5 year"],
    colors:["Brown","Black","Red",],
    highlights:["Care Instructions Gentle hand wash or machine wash on a delicate cold cycle.  Do not bleach.  Dry in shade to preserve the softness of the fur and velvet."],
    features:["Premium Fabric: High-quality soft velvet inside/base with a dense, cozy outer fur texture.","Stylish Design: Striped collared frock coat with gold-tone buckle straps, pearl-style buttons, and soft tassel drawstrings.","Comfortable Fit: Matching solid velvet/fleece trousers with a gentle elasticated waistband for easy movement.","Complete 2-Piece Set: 1 Long-sleeve fur/velvet coat + 1 Matching trouser.","Available Colors: Classic Red & Black Stripe, Warm Brown & Black Stripe, Charcoal Black & Grey Stripe.","Sizes Available: S, M, L (Recommended Age: 1 to 5 Years).","Quality Assurance: Durable stitching, skin-friendly fabric, and fade-resistant rich colors."],
    desc:"Keep your little princess warm, cozy, and stylish this winter with the SamKids Luxury Velvet & Fur 2-Piece Suit. Designed with ultra-soft velvet fabric and a plush outer fur finish, this outfit offers premium warmth without compromising on comfort. Featuring a trendy striped frock-style coat with decorative gold buckles, pearl buttons, and a waist drawstring, paired with matching solid elastic-waist trousers—perfect for casual outings, winter parties, and festive gatherings." },
  { id:9, cat:"baby-girls", name:"SamKids Baby Girl Spotted Faux Fur & Velvet Winter 2-Piece Suit – Bow Frock Coat & Fur-Cuff Trouser Set (Sizes S, M, L | Age 1–5 Years)", price:1995, salePrice:1445, badge:"", inStock:true,
    images:["images/1797925396600.webp","images/1797925399700.webp","images/1797925410654.webp"],
    sizes:["size","S.M.L","1year to 5 year"],
    colors:["brown" , "pink"],
    highlights:["Care Instructions Gentle hand wash or machine wash on a delicate cold cycle.  Do not bleach.  Dry in shade to preserve the softness of the fur and velvet."],
    features:["Fabric & Quality: Soft velvet/corduroy-velvet base with dense, fluffy outer faux fur; neat stitching and skin-friendly warmth.","Available Colors: Camel Brown & White Spot, Pastel Lilac Pink & White Spot.","Sizes: S, M, L (Age 1 to 5 Years).","SamKids spotted fur winter suit, baby girl faux fur velvet 2 piece set, kids bow frock coat trouser winter, 1 to 5 years girl winter dress Pakistan, fur cuff velvet trouser kids, toddler girl warm party suit"],
    desc:"Wrap your little one in cozy luxury with the SamKids Spotted Faux Fur & Velvet Winter 2-Piece Suit. Crafted with soft velvet/corduroy-velvet sleeves and matching trousers paired with a plush spotted faux-fur frock coat, cute bow accents, and fur-trimmed ankle cuffs, it’s ideal for winter outings, birthdays, and festive events." },
  ];