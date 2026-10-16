// Comprehensive Kenya crop catalog with categories and image paths
export interface CropItem {
  id: string;
  name: string;
  category: CropCategory;
  image: string;
  varieties?: string[];
}

export type CropCategory =
  | "cereals"
  | "legumes"
  | "vegetables"
  | "fruits"
  | "cash_crops"
  | "roots_tubers"
  | "herbs_spices";

export const CROP_CATEGORIES: { id: CropCategory; label: string }[] = [
  { id: "cereals", label: "Cereals & Grains" },
  { id: "legumes", label: "Legumes & Pulses" },
  { id: "vegetables", label: "Vegetables" },
  { id: "fruits", label: "Fruits" },
  { id: "cash_crops", label: "Cash Crops" },
  { id: "roots_tubers", label: "Roots & Tubers" },
  { id: "herbs_spices", label: "Herbs & Spices" },
];

export const CROPS: CropItem[] = [
  // Cereals & Grains
  { id: "maize", name: "Maize", category: "cereals", image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=600&q=80", varieties: ["White Maize", "Yellow Maize", "H614D", "DH04"] },
  { id: "wheat", name: "Wheat", category: "cereals", image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80", varieties: ["Kenya Fahari", "Eagle 10", "Njoro BW2"] },
  { id: "rice", name: "Rice", category: "cereals", image: "https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?auto=format&fit=crop&w=600&q=80", varieties: ["Basmati", "BW 196", "IR 2793"] },
  { id: "sorghum", name: "Sorghum", category: "cereals", image: "https://images.unsplash.com/photo-1627920769842-6887c6df05ca?auto=format&fit=crop&w=600&q=80", varieties: ["Gadam", "Serena", "Seredo"] },
  { id: "millet", name: "Millet", category: "cereals", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80", varieties: ["Finger Millet", "Pearl Millet", "Foxtail Millet"] },
  { id: "barley", name: "Barley", category: "cereals", image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=600&q=80" },

  // Legumes & Pulses
  { id: "beans", name: "Beans", category: "legumes", image: "https://images.unsplash.com/photo-1551462147-ff29053bfc14?auto=format&fit=crop&w=600&q=80", varieties: ["Rosecoco", "Mwitemania", "Red Haricot", "Pinto"] },
  { id: "green_grams", name: "Green Grams (Ndengu)", category: "legumes", image: "https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?auto=format&fit=crop&w=600&q=80", varieties: ["Ndengu", "KS20"] },
  { id: "cowpeas", name: "Cowpeas", category: "legumes", image: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=600&q=80" },
  { id: "pigeon_peas", name: "Pigeon Peas", category: "legumes", image: "https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=600&q=80" },
  { id: "soybeans", name: "Soybeans", category: "legumes", image: "https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=600&q=80" },
  { id: "chickpeas", name: "Chickpeas", category: "legumes", image: "https://images.unsplash.com/photo-1515543904379-3d757afe72e4?auto=format&fit=crop&w=600&q=80" },
  { id: "lentils", name: "Lentils", category: "legumes", image: "https://images.unsplash.com/photo-1585994192701-f1a505c817ea?auto=format&fit=crop&w=600&q=80" },
  { id: "groundnuts", name: "Groundnuts", category: "legumes", image: "https://images.unsplash.com/photo-1567894340315-735d7c361db0?auto=format&fit=crop&w=600&q=80" },

  // Vegetables
  { id: "tomatoes", name: "Tomatoes", category: "vegetables", image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80", varieties: ["Roma", "Beefsteak", "Cherry", "Cal-J"] },
  { id: "onions", name: "Onions", category: "vegetables", image: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=600&q=80", varieties: ["Red Creole", "White", "Spring Onions"] },
  { id: "cabbage", name: "Cabbage", category: "vegetables", image: "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?auto=format&fit=crop&w=600&q=80", varieties: ["Gloria F1", "Copenhagen", "Drumhead"] },
  { id: "kale", name: "Kale (Sukuma Wiki)", category: "vegetables", image: "https://images.unsplash.com/photo-1524179091875-bf99a9a6fa57?auto=format&fit=crop&w=600&q=80" },
  { id: "spinach", name: "Spinach", category: "vegetables", image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=600&q=80" },
  { id: "capsicum", name: "Capsicum", category: "vegetables", image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=600&q=80", varieties: ["Green Bell", "Red Bell", "Yellow Bell"] },
  { id: "carrots", name: "Carrots", category: "vegetables", image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5c317?auto=format&fit=crop&w=600&q=80" },
  { id: "peas", name: "Garden Peas", category: "vegetables", image: "https://images.unsplash.com/photo-1587735243615-c03f25aaff15?auto=format&fit=crop&w=600&q=80" },
  { id: "french_beans", name: "French Beans", category: "vegetables", image: "https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?auto=format&fit=crop&w=600&q=80" },
  { id: "broccoli", name: "Broccoli", category: "vegetables", image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=600&q=80" },
  { id: "cucumber", name: "Cucumber", category: "vegetables", image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?auto=format&fit=crop&w=600&q=80" },
  { id: "pumpkin", name: "Pumpkin", category: "vegetables", image: "https://images.unsplash.com/photo-1506917728037-b6fb01c4cc45?auto=format&fit=crop&w=600&q=80" },
  { id: "butternut", name: "Butternut", category: "vegetables", image: "https://images.unsplash.com/photo-1570586435848-d39b56f2f2be?auto=format&fit=crop&w=600&q=80" },
  { id: "amaranth", name: "Amaranth (Terere)", category: "vegetables", image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80" },

  // Fruits
  { id: "bananas", name: "Bananas", category: "fruits", image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=600&q=80", varieties: ["Cavendish", "Apple Banana", "Cooking Banana"] },
  { id: "avocado", name: "Avocado", category: "fruits", image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=600&q=80", varieties: ["Hass", "Fuerte", "Pueblo"] },
  { id: "mango", name: "Mango", category: "fruits", image: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=600&q=80", varieties: ["Apple Mango", "Tommy Atkins", "Kent", "Ngowe"] },
  { id: "passion_fruit", name: "Passion Fruit", category: "fruits", image: "https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=600&q=80", varieties: ["Purple", "Yellow"] },
  { id: "pineapple", name: "Pineapple", category: "fruits", image: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=600&q=80" },
  { id: "watermelon", name: "Watermelon", category: "fruits", image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80", varieties: ["Sugar Baby", "Crimson Sweet"] },
  { id: "papaya", name: "Papaya", category: "fruits", image: "https://images.unsplash.com/photo-1517282009859-f000ec3b26fe?auto=format&fit=crop&w=600&q=80" },
  { id: "oranges", name: "Oranges", category: "fruits", image: "https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=600&q=80" },
  { id: "strawberries", name: "Strawberries", category: "fruits", image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80" },
  { id: "grapes", name: "Grapes", category: "fruits", image: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=600&q=80" },

  // Cash Crops
  { id: "coffee", name: "Coffee", category: "cash_crops", image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80", varieties: ["Arabica AA", "Arabica AB", "Robusta"] },
  { id: "tea", name: "Tea", category: "cash_crops", image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=600&q=80", varieties: ["Purple Tea", "Green Tea", "Black Tea"] },
  { id: "sugarcane", name: "Sugarcane", category: "cash_crops", image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=600&q=80" },
  { id: "cotton", name: "Cotton", category: "cash_crops", image: "https://images.unsplash.com/photo-1606041008023-472dfb5e530f?auto=format&fit=crop&w=600&q=80" },
  { id: "pyrethrum", name: "Pyrethrum", category: "cash_crops", image: "https://images.unsplash.com/photo-1508784411316-02b8cd4d3a3a?auto=format&fit=crop&w=600&q=80" },
  { id: "sisal", name: "Sisal", category: "cash_crops", image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=600&q=80" },
  { id: "macadamia", name: "Macadamia Nuts", category: "cash_crops", image: "https://images.unsplash.com/photo-1536591375315-1b8384213b30?auto=format&fit=crop&w=600&q=80" },
  { id: "sunflower", name: "Sunflower", category: "cash_crops", image: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=600&q=80" },

  // Roots & Tubers
  { id: "potatoes", name: "Irish Potatoes", category: "roots_tubers", image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=600&q=80", varieties: ["Shangi", "Dutch Robyjn", "Kenya Karibu"] },
  { id: "sweet_potatoes", name: "Sweet Potatoes", category: "roots_tubers", image: "https://images.unsplash.com/photo-1596097635121-14b63b7a0c19?auto=format&fit=crop&w=600&q=80", varieties: ["Orange-fleshed", "White", "Purple"] },
  { id: "cassava", name: "Cassava", category: "roots_tubers", image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=600&q=80" },
  { id: "arrowroot", name: "Arrowroot (Nduma)", category: "roots_tubers", image: "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?auto=format&fit=crop&w=600&q=80" },
  { id: "yams", name: "Yams", category: "roots_tubers", image: "https://images.unsplash.com/photo-1589927986089-35812388d1f4?auto=format&fit=crop&w=600&q=80" },

  // Herbs & Spices
  { id: "coriander", name: "Coriander (Dhania)", category: "herbs_spices", image: "https://images.unsplash.com/photo-1589135233689-d56d6a2f4cf7?auto=format&fit=crop&w=600&q=80" },
  { id: "chili", name: "Chili Pepper", category: "herbs_spices", image: "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=600&q=80", varieties: ["African Bird's Eye", "Habanero", "Cayenne"] },
  { id: "garlic", name: "Garlic", category: "herbs_spices", image: "https://images.unsplash.com/photo-1615477054992-06e12e3e5066?auto=format&fit=crop&w=600&q=80" },
  { id: "ginger", name: "Ginger", category: "herbs_spices", image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80" },
  { id: "turmeric", name: "Turmeric", category: "herbs_spices", image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=600&q=80" },
];

// All 47 Kenya counties
export const KENYA_COUNTIES = [
  "Baringo", "Bomet", "Bungoma", "Busia", "Elgeyo-Marakwet", "Embu",
  "Garissa", "Homa Bay", "Isiolo", "Kajiado", "Kakamega", "Kericho",
  "Kiambu", "Kilifi", "Kirinyaga", "Kisii", "Kisumu", "Kitui",
  "Kwale", "Laikipia", "Lamu", "Machakos", "Makueni", "Mandera",
  "Marsabit", "Meru", "Migori", "Mombasa", "Murang'a", "Nairobi",
  "Nakuru", "Nandi", "Narok", "Nyamira", "Nyandarua", "Nyeri",
  "Samburu", "Siaya", "Taita-Taveta", "Tana River", "Tharaka-Nithi",
  "Trans Nzoia", "Turkana", "Uasin Gishu", "Vihiga", "Wajir",
  "West Pokot",
];

// Farm size options
export const FARM_SIZES = [
  { id: "under_1", label: "Under 1 acre", description: "Kitchen garden / urban farm" },
  { id: "1_5", label: "1–5 acres", description: "Smallholder farm" },
  { id: "5_20", label: "5–20 acres", description: "Medium farm" },
  { id: "20_50", label: "20–50 acres", description: "Large farm" },
  { id: "over_50", label: "50+ acres", description: "Commercial estate" },
];

// Units available for listing
export const LISTING_UNITS = [
  { id: "kg", label: "Kilogram (kg)", shortLabel: "kg" },
  { id: "bag_90kg", label: "Bag (90 kg)", shortLabel: "90kg bag" },
  { id: "debe_20kg", label: "Debe (20 kg)", shortLabel: "20kg debe" },
  { id: "gorogoro_2kg", label: "Gorogoro (2 kg)", shortLabel: "2kg tin" },
  { id: "crate", label: "Crate", shortLabel: "crate" },
];

export function getCropFallbackImage(cropName?: string): string {
  if (!cropName) {
    return "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=600&q=80";
  }
  const normalized = cropName.toLowerCase().trim();
  const match = CROPS.find((c) =>
    normalized.includes(c.name.toLowerCase()) ||
    normalized.includes(c.id.toLowerCase()) ||
    c.name.toLowerCase().includes(normalized) ||
    c.varieties?.some((v) => normalized.includes(v.toLowerCase()))
  );
  if (match) return match.image;

  if (normalized.includes("maize") || normalized.includes("corn")) {
    return "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=600&q=80";
  }
  if (normalized.includes("tomato")) {
    return "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80";
  }
  if (normalized.includes("onion")) {
    return "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=600&q=80";
  }
  if (normalized.includes("potato")) {
    return "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=600&q=80";
  }
  if (normalized.includes("cabbage") || normalized.includes("sukuma") || normalized.includes("kale")) {
    return "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?auto=format&fit=crop&w=600&q=80";
  }
  if (normalized.includes("bean")) {
    return "https://images.unsplash.com/photo-1551462147-ff29053bfc14?auto=format&fit=crop&w=600&q=80";
  }
  if (normalized.includes("avocado")) {
    return "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=600&q=80";
  }
  if (normalized.includes("banana")) {
    return "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=600&q=80";
  }
  if (normalized.includes("coffee")) {
    return "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80";
  }
  if (normalized.includes("tea")) {
    return "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=600&q=80";
  }
  if (normalized.includes("mango")) {
    return "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=600&q=80";
  }
  if (normalized.includes("watermelon")) {
    return "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80";
  }

  return "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=600&q=80";
}

