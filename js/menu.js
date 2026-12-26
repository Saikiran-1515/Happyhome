// Happy Home Restaurant & Curry Point — verified menu supplied by the restaurant.
const categories = [
  { name: "Biryanis", slug: "biryanis" },
  { name: "Live Cooker Pulav's", slug: "live-cooker-pulavs" },
  { name: "Veg Biryanis", slug: "veg-biryanis" },
  { name: "Veg Starters", slug: "veg-starters" },
  { name: "Non-Veg Starters", slug: "non-veg-starters" },
  { name: "Tandoori Kebabs", slug: "tandoori-kebabs" },
  { name: "Rice Items (Non-Veg)", slug: "rice-items-non-veg" },
  { name: "Non-Veg Curries", slug: "non-veg-curries" },
  { name: "Veg Curries", slug: "veg-curries" },
  { name: "Rice Items (Veg)", slug: "rice-items-veg" },
  { name: "Roti's", slug: "rotis" },
  { name: "Noodles", slug: "noodles" },
  { name: "Soups", slug: "soups" },
  { name: "Meals", slug: "meals" },
  { name: "Pulkas", slug: "pulkas" }
];

// Each item uses its category's representative food photograph.
const menuItems = {
  "biryanis": [
    ["Chicken Dum Biryani (Single)",150], ["Chicken Dum Biryani (Large)",250], ["Chicken Fry Biryani (Single)",150],
    ["Chicken Fry Biryani (Large)",250], ["Chicken Mughlai Biryani",220], ["Chicken Gongura Biryani",200],
    ["Kalmi Double Joint Biryani",350], ["Chicken Boneless Biryani",220], ["Chicken Fry Ghee Roast Biryani",200],
    ["Egg Biryani",135], ["Fish Biryani",250], ["Happy Home SPL Mix Biryani",350], ["Crab Biryani",250],
    ["Prawn Biryani",250], ["Mutton Fry Biryani (Single)",300], ["Mutton Fry Biryani (Large)",400],
    ["Mutton Fry Ghee Roast Biryani",320], ["Chicken Pot Biriyani (SPCL)",250]
  ],
  "live-cooker-pulavs": [["Chicken Pulav",270], ["Prawn Pulav",320], ["Mutton Pulav",390], ["Mixed Non-Veg Pulav",350], ["Mixed Veg Pulav",220]],
  "veg-biryanis": [["Veg Dum Biryani",120], ["Paneer Biryani",180], ["Mushroom Biryani",180], ["Cashew Biryani",200], ["Mixed Veg Biryani",200]],
  "veg-starters": [["Gobi Manchurian",180], ["Chilly Paneer",200], ["Paneer Majestic",200], ["Mushroom Manchurian",200], ["Mushroom 65",200], ["Chilly Baby Corn",200], ["Crispy Corn",200], ["Mushroom Salt & Pepper",200]],
  "non-veg-starters": [
    ["Chicken Manchurian",200], ["Chilli Chicken",200], ["Chicken 65",200], ["Garlic Chicken",200], ["Chicken 555",200],
    ["Hongkong Chicken",200], ["Chicken Ghee Roast",200], ["Pepper Chicken",200], ["Kaju Chicken",240],
    ["Chicken Lollipop (Wet & Dry, 8 PCS)",300], ["Chicken Wings (6 PCS)",120], ["Lemon Chicken",200],
    ["Chicken Majestics",200], ["Dragon Chicken",200], ["Chicken Pakoda (Bone)",150], ["Chicken Pakoda (Boneless)",200],
    ["Chicken Drumsticks (6 PCS)",280], ["Apollo Fish",220], ["Chilly Fish",220], ["Garlic Fish",220],
    ["Loose Prawns",240], ["Chilly Prawns",240], ["Prawn 65",240], ["Prawn Pakoda",250], ["Prawn Manchurian",240],
    ["Chilly Egg",150], ["Egg 65",150], ["Egg Manchurian",150], ["Eggs Burji (3 Eggs)",120],
    ["Eggs Omlete (2 Eggs)",80], ["Boiled Egg (2 Eggs)",40]
  ],
  "tandoori-kebabs": [
    ["Panner Tikka",220], ["Chicken Tikka",260], ["Chicken Malai Tikka",260], ["Tangadi Malai Tikka",260],
    ["Tangadi Kebab (Half)",180], ["Tangadi Kebab (Full)",300], ["Tandoori Chicken (Half)",250],
    ["Tandoori Chicken (Full)",450], ["Hariyali Chicken Tikka",240], ["Chicken Halfgani Tikka",240],
    ["Happy Home SPCL Tandoori Platter (Non-Veg)",600], ["Achari Tikka",240], ["Garlic Tikka",240]
  ],
  "rice-items-non-veg": [["Egg Fried Rice",140], ["Chicken Fried Rice",160], ["Mixed Non-Veg Fried Rice",220], ["Chicken Schezwan Fried Rice",200], ["Hong-Kong Chicken Fried Rice",200]],
  "non-veg-curries": [
    ["Chicken Curry Boneless",200], ["Chicken Chettinad",200], ["Andhra Chicken Curry",200], ["Mughlai Chicken Curry",240],
    ["Chicken Butter Masala",200], ["Kadai Chicken Curry",220], ["Punjabi Chicken (Bone)",200], ["Punjabi Chicken (Boneless)",220],
    ["Algani Chicken",200], ["Lahori Chicken",280], ["Chicken Hyderabadi",280], ["Chicken Chatpata",280],
    ["Mutton Curry",300], ["Mutton Fry",350], ["Mutton Ghee Roast",380]
  ],
  "veg-curries": [
    ["Tomato Curry",140], ["Aloo Gobi Masala",150], ["Mixed Veg Curry",180], ["Cashew Tomato",240], ["Cashew Curry",250],
    ["Cashew Masala",260], ["Cashew Mushroom",240], ["Kadai Paneer",180], ["Paneer Butter Masala",180],
    ["Palak Paneer",180], ["Kadai Mushroom",180], ["Mushroom Masala",180], ["Paneer Tikka Masala",200],
    ["Veg Kadai",210], ["Greenpeace Masala",210]
  ],
  "rice-items-veg": [["Curd Rice",100], ["Zeera Rice",100], ["Veg Fried Rice",120], ["Veg Manchurian Fried Rice",180], ["Veg Schezwan Fried Rice",150], ["Paneer Fried Rice",180], ["Mushroom Fried Rice",180], ["Kaju Fried Rice",220], ["Baby Corn Fried Rice",150]],
  "rotis": [["Thandoori Roti",25], ["Butter Roti",30], ["Plain Naan",30], ["Butter Naan",35], ["Garlic Naan",45], ["Cheese Naan",50], ["Plain Kulcha",50], ["Masala Kulcha",60], ["Paneer Kulcha",80], ["Tandoori Parota",70]],
  "noodles": [["Veg Noodles",100], ["Veg Manchurian Noodles",180], ["Egg Noodles",120], ["Chicken Noodles",140], ["Chicken Schezwan Noodles",180]],
  "soups": [["Veg Hot & Sour Soup",80], ["Veg Manchow Soup",80], ["Veg Sweet Corn Soup",70], ["Chicken Hot & Sour Soup",100], ["Chicken Manchow Soup",100]],
  "meals": [["Mini Meals",90], ["Veg Meals (Single)",120], ["Veg Meals (Full)",150], ["Meals with Chicken Curry",160], ["Meals with Fish Curry",150]],
  "pulkas": [["Pulka (2) with Curry",30], ["Chapathi (2) with Curry",50], ["Parotta (2) with Curry",60]]
};

const categoryGrid = document.querySelector("#category-grid");
if (categoryGrid) {
  categoryGrid.innerHTML = categories.map((category, index) => {
    const imagePath = `images/categories/${category.slug}.jpg`;
    const count = menuItems[category.slug].length;
    return `
      <a class="category-card" href="categories/${category.slug}.html" aria-label="${category.name}, ${count} items">
        <img class="category-image" src="${imagePath}" alt="${category.name} food" loading="lazy">
        <span class="category-shade"></span>
        <span class="category-number">${String(index + 1).padStart(2, "0")}</span>
        <span class="category-name">${category.name}</span>
        <span class="category-arrow">${count} items · Explore →</span>
      </a>`;
  }).join("");
}

const categoryPage = document.querySelector("#category-items");
if (categoryPage) {
  const slug = categoryPage.dataset.category;
  const category = categories.find(item => item.slug === slug);
  const title = document.querySelector("#category-title");
  const list = document.querySelector("#food-list");
  if (category && title) title.textContent = category.name;
  const items = menuItems[slug] || [];
  const slugify = name => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  if (list) {
    list.innerHTML = items.map(([name, price]) => {
      const imagePath = `../images/foods/${slug}/${slugify(name)}.jpg`;
      return `
      <article class="food-card">
        <div class="food-photo"><img src="${imagePath}" alt="${name}" loading="lazy" onerror="this.onerror=null;this.src='../images/foods/placeholder.svg';"></div>
        <div class="food-copy"><h3>${name}</h3></div>
        <strong class="food-price">₹${price}</strong>
      </article>`;
    }).join("");
  }
}
