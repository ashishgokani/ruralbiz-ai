export interface SubCategory {
  id: string;
  name: string;
}

export interface BusinessCategoryGroup {
  id: string;
  name: string;
  icon: string;
  subCategories: string[];
}

export const BUSINESS_CATEGORIES: BusinessCategoryGroup[] = [
  {
    id: "agri_livestock",
    name: "Agriculture & Livestock",
    icon: "🐄",
    subCategories: [
      "Dairy Farming",
      "Poultry Farming",
      "Goat Farming",
      "Sheep Farming",
      "Cattle Farming",
      "Animal Feed Business",
      "Other Agriculture & Livestock"
    ]
  },
  {
    id: "agri_food",
    name: "Agriculture & Food",
    icon: "🌾",
    subCategories: [
      "Vegetable Farming",
      "Fruit Farming",
      "Grain Processing",
      "Flour Mill",
      "Spice Processing",
      "Pickle/Papad Production",
      "Food Processing",
      "Other Agriculture & Food"
    ]
  },
  {
    id: "retail_trading",
    name: "Retail & Trading",
    icon: "🛍️",
    subCategories: [
      "Grocery Store",
      "Kirana Store",
      "Clothing Store",
      "Footwear Shop",
      "Hardware Store",
      "Mobile Accessories",
      "Fertilizer & Seed Store",
      "Other Retail & Trading"
    ]
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    icon: "🏭",
    subCategories: [
      "Furniture Unit",
      "Textiles",
      "Garments",
      "Pottery Unit",
      "Handicrafts",
      "Packaging Material",
      "Small Manufacturing Unit",
      "Other Manufacturing"
    ]
  },
  {
    id: "food_hospitality",
    name: "Food & Hospitality",
    icon: "🍽️",
    subCategories: [
      "Restaurant / Dhaba",
      "Tea & Snack Shop",
      "Tiffin Service",
      "Bakery",
      "Catering Service",
      "Hotel / Guest House",
      "Other Food & Hospitality"
    ]
  },
  {
    id: "transport_logistics",
    name: "Transport & Logistics",
    icon: "🚚",
    subCategories: [
      "Local Auto/Rickshaw Transport",
      "Goods Transport",
      "Delivery Service",
      "Vehicle Rental",
      "Other Transport & Logistics"
    ]
  },
  {
    id: "services_repair",
    name: "Services & Repair",
    icon: "🔧",
    subCategories: [
      "Mobile Repair",
      "Electrical Services",
      "Plumbing Services",
      "Vehicle Repair Garage",
      "Welding Workshop",
      "Carpentry Services",
      "Computer & Internet Services",
      "Other Services & Repair"
    ]
  },
  {
    id: "digital_services",
    name: "Digital & Modern Services",
    icon: "💻",
    subCategories: [
      "Digital Service Center (CSC)",
      "Printing & Photocopy Center",
      "Online Services",
      "E-commerce Support",
      "Digital Marketing Agency",
      "Other Digital Service"
    ]
  },
  {
    id: "rural_artisan",
    name: "Rural & Artisan Enterprises",
    icon: "🧵",
    subCategories: [
      "Handicrafts",
      "Tailoring & Stitching",
      "Embroidery Work",
      "Carpet & Textile Work",
      "Traditional Crafts",
      "Other Rural & Artisan Work"
    ]
  },
  {
    id: "waste_resource",
    name: "Waste & Resource-Based",
    icon: "♻️",
    subCategories: [
      "Recycling Unit",
      "Composting Plant",
      "Organic Waste Management",
      "Biomass-related Enterprise",
      "Other Waste & Resource Enterprise"
    ]
  },
  {
    id: "construction_building",
    name: "Construction & Building",
    icon: "🏗️",
    subCategories: [
      "Building Material Store",
      "Cement Products",
      "Bricks & Blocks Manufacturing",
      "Construction Services",
      "Other Construction & Building"
    ]
  },
  {
    id: "other_enterprise",
    name: "Other Enterprise",
    icon: "📦",
    subCategories: [
      "Custom Enterprise / Niche Idea"
    ]
  }
];
