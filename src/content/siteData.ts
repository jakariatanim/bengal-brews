export const SITE_INFO = {
  name: "Bengal Brews",
  tagline: "Freshly Brewed. Warmly Served.",
  address: "House #23, Road #23, Sector 07, Uttara, Dhaka-1230, Bangladesh",
  phone: "(+880) 1738625136",
  email: "jakaria.connect@gmail.com",
  hours: "Monday – Sunday: 9:00 AM – 10:00 PM",
  mapsUrl: "https://maps.app.goo.gl/6Pt27DSP5icbTXwQ9",
  social: {
    facebook: "https://www.facebook.com/JakariaAhmodTanim",
    instagram: "https://www.instagram.com/jakaria_tanim",
    x: "https://x.com",
  },
};

export function formatBDT(amount: number): string {
  return `৳${amount}`;
}

export const MENU_DRINKS = [
  { name: "Espresso", price: 420, description: "Rich and bold", image: "/images/menu/01-espresso.jpg" },
  { name: "Latte", price: 540, description: "Smooth with steamed milk", image: "/images/menu/02-latte.jpg" },
  { name: "Cappuccino", price: 480, description: "Perfect foam balance", image: "/images/menu/03-cappuccino.jpg" },
  { name: "Hot Chocolate", price: 480, description: "Rich and creamy", image: "/images/menu/04-hot-chocolate.jpg" },
  { name: "Iced Coffee", price: 420, description: "Refreshing cold brew", image: "/images/menu/05-iced-coffee.jpg" },
  { name: "Chai Latte", price: 540, description: "Spiced tea blend", image: "/images/menu/06-chai-latte.jpg" },
];

export const MENU_PASTRIES = [
  { name: "Croissant", price: 360, description: "Flaky and buttery", image: "/images/menu/07-croissant.jpg" },
  { name: "Blueberry Muffin", price: 420, description: "Bursting with berries", image: "/images/menu/08-blueberry-muffin.jpg" },
  { name: "Cinnamon Roll", price: 480, description: "Sweet and gooey", image: "/images/menu/09-cinnamon-roll.jpg" },
  { name: "Chocolate Chip Cookie", price: 300, description: "Classic favorite", image: "/images/menu/10-chocolate-chip-cookie.jpg" },
  { name: "Scone", price: 360, description: "Perfect with tea", image: "/images/menu/11-scone.jpg" },
  { name: "Danish Pastry", price: 420, description: "Fruity and sweet", image: "/images/menu/12-danish-pastry.jpg" },
];

export const GALLERY_IMAGES = [
  {
    src: "/images/gallery/coffee-beans.jpeg",
    alt: "Freshly roasted whole coffee beans",
  },
  {
    src: "/images/gallery/coffee-cup.jpeg",
    alt: "Freshly brewed hot coffee served in a ceramic cup",
  },
  {
    src: "/images/gallery/latte-art.jpg",
    alt: "Handcrafted latte art poured by a Bengal Brews barista",
  },
  {
    src: "/images/gallery/pastry.jpeg",
    alt: "Freshly baked homemade pastries on display",
  },
  {
    src: "/images/gallery/coffee-shop.jpg",
    alt: "Interior seating and cozy ambiance of Bengal Brews coffee shop",
  },
  {
    src: "/images/gallery/interior.jpg",
    alt: "Spacious and inviting cafe interior at Bengal Brews",
  },
  {
    src: "/images/gallery/hero.jpeg",
    alt: "Freshly brewed latte and golden croissant at Bengal Brews",
  },
  {
    src: "/images/gallery/visit-cafe.jpeg",
    alt: "Cozy corner and seating area at Bengal Brews, Uttara",
  },
  {
    src: "/images/menu/07-croissant.jpg",
    alt: "Flaky and buttery freshly baked croissant",
  },
  {
    src: "/images/menu/08-blueberry-muffin.jpg",
    alt: "Blueberry muffin bursting with fresh berries",
  },
  {
    src: "/images/menu/09-cinnamon-roll.jpg",
    alt: "Sweet and gooey cinnamon roll with glaze",
  },
  {
    src: "/images/menu/10-chocolate-chip-cookie.jpg",
    alt: "Classic freshly baked chocolate chip cookie",
  },
  {
    src: "/images/menu/11-scone.jpg",
    alt: "Warm golden scone served fresh from our bakery",
  },
  {
    src: "/images/menu/12-danish-pastry.jpg",
    alt: "Fruity and sweet homemade Danish pastry",
  },
];

export const TEAM_MEMBERS = [
  {
    name: "Tanvir Ahmed",
    role: "Head Barista",
    image: "/images/team/tanvir-ahmed.jpg",
    bio: "Crafts every espresso and pour-over with precision and care.",
  },
  {
    name: "Imran Hossain",
    role: "Master Baker",
    image: "/images/team/imran-hossain.jpg",
    bio: "Bakes fresh croissants, loaves, and pastries every morning.",
  },
  {
    name: "Sarah Rahman",
    role: "Café Manager",
    image: "/images/team/sarah-rahman.jpg",
    bio: "Ensures every guest feels right at home at Bengal Brews.",
  },
];
