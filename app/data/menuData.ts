export type MenuItem = {
  id: number;
  name: string;
  price: string;
  desc?: string;
  category: 'signature' | 'coffee' | 'non-coffee' | 'food' | 'snack' | 'bottle' | 'can';
  image?: string;
  isBestSeller?: boolean;
};

export const menuItems: MenuItem[] = [
  // --- BANANA SERIES (Signature) ---
  {
    id: 101,
    name: "Velvet Banana Frappe",
    price: "38.000",
    desc: "Mixed of Red Velvet Coffee Blend With Touch Of Extra Banana Flavour",
    category: "signature",
    image: "/images/menu/velvet-banana-frappe.jpg",
    isBestSeller: true
  },
  {
    id: 102,
    name: "Banana Cookies",
    price: "39.000",
    desc: "A Vanilla Banana Frappe With Oreo Crumble Inside",
    category: "signature",
    image: "/images/menu/banana-cookies.jpg",
    isBestSeller: true
  },
  {
    id: 103,
    name: "Choco Banana Frappe",
    price: "37.000",
    desc: "The Special Chocolate Banana Frappe to Make Your Day",
    category: "signature",
    image: "/images/menu/choco-banana-frappe.jpg"
  },
  {
    id: 104,
    name: "Pandan Banana Latte",
    price: "28.000",
    desc: "The Perfect Mix Between Pandan And Banana Flavour With Our Special Latte",
    category: "signature",
    image: "/images/menu/pandan-banana-latte.jpg"
  },

  // --- SIGNATURE & 28 SPECIAL ---
  {
    id: 201,
    name: "Aren Latte",
    price: "24.000",
    desc: "Espresso + Fresh Milk + Palm Sugar. Our classic best seller.",
    category: "signature",
    image: "/images/menu/aren-latte.jpg",
    isBestSeller: true
  },
  {
    id: 202,
    name: "Canela Latte",
    price: "26.000",
    desc: "Espresso + Fresh Milk + A Touch of Local Flavours",
    category: "signature",
    image: "/images/menu/canela-latte.jpg"
  },
  {
    id: 203,
    name: "Frappe Caramelly",
    price: "35.000",
    desc: "Our Special Coffee Frappe Yet So Caramelly",
    category: "signature",
    image: "/images/menu/frappe-caramelly.jpg"
  },
  {
    id: 204,
    name: "Seasalt Latte",
    price: "32.000",
    desc: "Perfect balance of savory seasalt and creamy latte.",
    category: "signature",
    image: "/images/menu/seasalt-latte.jpg"
  },
  {
    id: 205,
    name: "Pink Latte",
    price: "25.000",
    desc: "Espresso + Fresh Milk + Strawberry Flavour",
    category: "signature",
    image: "/images/menu/pink-latte.jpg"
  },
  {
    id: 206,
    name: "Joy Latte",
    price: "26.000",
    desc: "A Joyful Cup of Coffee to EnJoy Life Anytime Anywhere",
    category: "signature",
    image: "/images/menu/joy-latte.jpg"
  },
  {
    id: 207,
    name: "Lemony Eston",
    price: "26.000",
    desc: "Coffee soda combination with the hint of lemon and honey",
    category: "signature",
    image: "/images/menu/lemony-eston.jpg"
  },
  {
    id: 208,
    name: "Brulle Seasalt",
    price: "35.000",
    desc: "Creamy seasalt with caramelized sugar on top",
    category: "signature",
    image: "/images/menu/brulle-seasalt.jpg"
  },
  {
    id: 209,
    name: "Regal Latte",
    price: "28.000",
    desc: "Espresso + Fresh Milk + Regal Biscuit + Rum Flavour",
    category: "signature",
    image: "/images/menu/regal-latte.jpg"
  },
  {
    id: 210,
    name: "CM Latte",
    price: "28.000",
    desc: "Espresso + fresh milk + delicious syrup + caramel sauce",
    category: "signature",
    image: "/images/menu/cm-latte.jpg"
  },
  {
    id: 211,
    name: "Sugal",
    price: "27.000",
    desc: "Regal Biscuit + Fresh Milk. Sweet treat for non-coffee lovers.",
    category: "signature",
    image: "/images/menu/sugal.jpg"
  },

  // --- COFFEE (Full Arabica & Basic) ---
  {
    id: 301,
    name: "Cafe Latte Full Arabica",
    price: "28.000",
    desc: "Smooth 100% Arabica espresso with steamed milk.",
    category: "coffee",
    image: "/images/menu/cafe-latte-full-arabica.jpg"
  },
  {
    id: 302,
    name: "Americano Full Arabica",
    price: "26.000",
    desc: "Pure 100% Arabica. Bold, fresh, and energizing.",
    category: "coffee",
    image: "/images/menu/americano-full-arabica.jpg"
  },
  {
    id: 303,
    name: "Americano Booster",
    price: "29.000",
    desc: "Extra strong kick for your deadline nights.",
    category: "coffee",
    image: "/images/menu/americano-booster.jpg"
  },
  {
    id: 304,
    name: "Café Mocha",
    price: "25.000",
    desc: "Espresso + Fresh Milk + Special Mocha Flavour",
    category: "coffee",
    image: "/images/menu/cafe-mocha.jpg"
  },
  {
    id: 305,
    name: "Manual Brew - Japanese",
    price: "35.000",
    desc: "Hand-brewed coffee served over ice.",
    category: "coffee",
    image: "/images/menu/manual-brew-japanese.jpg"
  },
  {
    id: 306,
    name: "White Latte",
    price: "24.000",
    desc: "Espresso + Fresh Milk + Condensed Milk",
    category: "coffee",
    image: "/images/menu/white-latte.jpg"
  },
  {
    id: 307,
    name: "Cafe Latte",
    price: "22.000",
    desc: "Classic Espresso + Fresh Milk + Simple Syrup",
    category: "coffee",
    image: "/images/menu/cafe-latte.jpg"
  },
  {
    id: 308,
    name: "Americano",
    price: "20.000",
    desc: "Classic Americano (Basic Blend)",
    category: "coffee",
    image: "/images/menu/americano.jpg"
  },
  {
    id: 309,
    name: "Flavoured Latte",
    price: "26.000",
    desc: "Espresso + Fresh Milk + Choice of Flavours.",
    category: "coffee",
    image: "/images/menu/flavoured-latte.jpg"
  },

  // --- NON COFFEE & MOCKTAILS ---
  {
    id: 402,
    name: "Matcha Latte",
    price: "27.000",
    desc: "Fresh Milk with Our Special Matcha Flavour.",
    category: "non-coffee",
    image: "/images/menu/matcha.jpg"
  },
  {
    id: 403,
    name: "Red Velvet",
    price: "25.000",
    desc: "Fresh Milk with Our Special Red Velvet Flavour.",
    category: "non-coffee",
    image: "/images/menu/red-velvet.jpg"
  },
  {
    id: 404,
    name: "Passion Chocolate",
    price: "25.000",
    desc: "Fresh Milk with Our Signature Chocolate.",
    category: "non-coffee",
    image: "/images/menu/passion-chocolate.jpg"
  },
  {
    id: 405,
    name: "Shakee Lychee",
    price: "31.000",
    desc: "Lychee Mocktail with Yakult twist.",
    category: "non-coffee",
    image: "/images/menu/shakee-lychee.jpg"
  },
  {
    id: 406,
    name: "Sprinkle Apple",
    price: "27.000",
    desc: "Apple Moctail dengan campuran Yakult.",
    category: "non-coffee",
    image: "/images/menu/sprinkle-apple.jpg"
  },
  {
    id: 407,
    name: "Shirley Strawberry",
    price: "27.000",
    desc: "Strawberry Moctail dengan campuran Yakult.",
    category: "non-coffee",
    image: "/images/menu/shirley-strawberry.jpg"
  },
  {
    id: 408,
    name: "Ice Lychee Tea",
    price: "27.000",
    desc: "Classic Ice Lychee Tea with real lychee fruit.",
    category: "non-coffee",
    image: "/images/menu/ice-lychee-tea.jpg"
  },
  {
    id: 409,
    name: "Lemon Tea",
    price: "23.000",
    desc: "Refreshing lemon tea served cold.",
    category: "non-coffee",
    image: "/images/menu/lemon-tea.jpg"
  },
  {
    id: 410,
    name: "Ice Tea",
    price: "19.000",
    desc: "Classic Ice Tea to refresh your day.",
    category: "non-coffee",
    image: "/images/menu/ice-tea.jpg"
  },
  {
    id: 411,
    name: "NyuzuBerry",
    price: "26.000",
    desc: "Creamy Flavoured Milk with Grated Cheese & Berry.",
    category: "non-coffee",
    image: "/images/menu/nyuzuberry.jpg"
  },
  {
    id: 412,
    name: "NyuzuPandan",
    price: "26.000",
    desc: "Creamy Flavoured Milk with Grated Cheese & Pandan.",
    category: "non-coffee",
    image: "/images/menu/nyuzupandan.jpg"
  },

  // --- 28 CAN SERIES ---
  {
    id: 801,
    name: "Biscoff Latte Can",
    price: "38.000",
    desc: "Signature Biscoff Latte in a premium can.",
    category: "can",
    image: "/images/menu/biscoff-latte.jpg"
  },
  {
    id: 802,
    name: "Black Booster Can",
    price: "38.000",
    desc: "High caffeine black coffee ready to drink.",
    category: "can",
    image: "/images/menu/black-booster.jpg"
  },
  {
    id: 803,
    name: "Floral Infusion Can",
    price: "38.000",
    desc: "Refreshing floral aromatic blend.",
    category: "can",
    image: "/images/menu/floral-infusion.jpg"
  },

  // --- 500ML BOTTLED SERIES ---
  {
    id: 901,
    name: "Signature 500ml",
    price: "70.000",
    desc: "Our Delicious 500 ml Bottled Signature READY to Serve.",
    category: "bottle",
    image: "/images/menu/signature-500ml.jpg",
    isBestSeller: true
  },
  {
    id: 902,
    name: "Basic 500ml",
    price: "52.000",
    desc: "Your daily caffeine fix in a bottle.",
    category: "bottle",
    image: "/images/menu/basic-500ml.jpg"
  },
  {
    id: 903,
    name: "Flavoured Latte 500ml",
    price: "72.000",
    desc: "Sweet and creamy flavoured latte to go.",
    category: "bottle",
    image: "/images/menu/flavoured-latte-500ml.jpg"
  },
  {
    id: 904,
    name: "Non Coffee 500ml",
    price: "72.000",
    desc: "Red Velvet, Matcha, or Chocolate in a big bottle.",
    category: "bottle",
    image: "/images/menu/non-coffee-500ml.jpg"
  },

  // --- FOOD (Main Course, Pasta, Pizza) ---
  {
    id: 501,
    name: "Italian De Pizza",
    price: "44.000",
    desc: "Margaritha / Smoked Beef / Cheesy.",
    category: "food",
    image: "/images/menu/italian-de-pizza.jpg",
    isBestSeller: true
  },
  {
    id: 502,
    name: "Aglio De Grilled Chicken",
    price: "40.000",
    desc: "Spaghetti Aglio Olio with Grilled Chicken topping.",
    category: "food",
    image: "/images/menu/aglio-de-grilled-chicken.jpg"
  },
  {
    id: 503,
    name: "Mac And Cheese",
    price: "35.000",
    desc: "Creamy macaroni and cheese pasta.",
    category: "food",
    image: "/images/menu/mac-and-cheese.jpg"
  },
  {
    id: 506,
    name: "Ayam Taliwang",
    price: "43.000",
    desc: "Signature spicy grilled chicken Lombok style.",
    category: "food",
    image: "/images/menu/ayam-taliwang.jpg"
  },
  {
    id: 507,
    name: "Fish And Chips",
    price: "36.000",
    desc: "Crispy dori fish with french fries.",
    category: "food",
    image: "/images/menu/fish-and-chips.jpg"
  },
  {
    id: 508,
    name: "Nasi Goreng 28",
    price: "42.000",
    desc: "Special fried rice with signature spices.",
    category: "food",
    image: "/images/menu/nasi-goreng-28.jpg"
  },
  {
    id: 509,
    name: "Rice Bowl Chicken",
    price: "35.000",
    desc: "Choice of Blackpepper / Sambal Matah / Teriyaki / Sambal Bawang.",
    category: "food",
    image: "/images/menu/rice-bowl-chicken.jpg"
  },
  {
    id: 510,
    name: "Crispy Chicken Kailan",
    price: "44.000",
    desc: "Crispy chicken with savory cheese kailan.",
    category: "food",
    image: "/images/menu/crispy-chicken-cheese-kailan.jpg"
  },
  {
    id: 511,
    name: "Dori Butter Rice",
    price: "39.000",
    desc: "Fried dori fish served with savory butter rice.",
    category: "food",
    image: "/images/menu/dori-butter-rice.jpg"
  },
  {
    id: 512,
    name: "Chicken Cordon Bleu",
    price: "44.000",
    desc: "Breaded chicken stuffed with ham and cheese.",
    category: "food",
    image: "/images/menu/chicken-cordon-bleu.jpg"
  },
  {
    id: 513,
    name: "Beef Hamburg Rice",
    price: "50.000",
    desc: "Juicy beef hamburg steak with rice.",
    category: "food",
    image: "/images/menu/beef-hamburg-rice.jpg"
  },
  {
    id: 514,
    name: "Beef Bulgogi Ricebowl",
    price: "55.000",
    desc: "Korean style beef bulgogi ricebowl.",
    category: "food",
    image: "/images/menu/beef-bulgogi-ricebowl.jpg"
  },
  {
    id: 515,
    name: "Caesar Salad",
    price: "38.000",
    desc: "Fresh romaine lettuce with parmesan and croutons.",
    category: "food",
    image: "/images/menu/caesar-salad.jpg"
  },

  // --- SNACKS ---
  {
    id: 602,
    name: "French Fries",
    price: "23.000",
    desc: "Classic golden crispy potato fries.",
    category: "snack",
    image: "/images/menu/french-fries.jpg"
  },
  {
    id: 603,
    name: "Chicken Popcorn",
    price: "32.000",
    desc: "Bite-sized crispy chicken.",
    category: "snack",
    image: "/images/menu/chicken-popcorn.jpg"
  },
  {
    id: 605,
    name: "Tahu Cabai Garam",
    price: "25.000",
    desc: "Crispy tofu with spicy salt seasoning.",
    category: "snack",
    image: "/images/menu/tahu-cabai-garam.jpg"
  },
  {
    id: 606,
    name: "Onion Rings",
    price: "27.000",
    desc: "Crispy fried onion rings.",
    category: "snack",
    image: "/images/menu/onion-rings.jpg"
  },
  {
    id: 607,
    name: "28 Platter",
    price: "55.000",
    desc: "Signature sharing platter.",
    category: "snack",
    image: "/images/menu/28-latter.jpg"
  },
  {
    id: 608,
    name: "Croissant",
    price: "23.000",
    desc: "Buttery and flaky french pastry.",
    category: "snack",
    image: "/images/menu/croissant.jpg"
  },
  {
    id: 609,
    name: "Burn Cheese Cake",
    price: "40.000",
    desc: "Basque style burnt cheesecake.",
    category: "snack",
    image: "/images/menu/burn-chesse-cake.jpg"
  },
  {
    id: 610,
    name: "Cheese Cake",
    price: "40.000",
    desc: "Classic creamy cheesecake slice.",
    category: "snack",
    image: "/images/menu/chesse-cake.jpg"
  },
  {
    id: 611,
    name: "Lumer Donuts",
    price: "14.000",
    desc: "Melted donuts. Ask staff for available options.",
    category: "snack",
    image: "/images/menu/lumer-donuts.jpg"
  }
];