import Product1 from '../assets/product1.jpg';
import Product2 from '../assets/product2.jpg';
import Product3 from '../assets/product3.jpg';
import Product4 from '../assets/product4.jpg';
import Product5 from '../assets/product5.jpg';
import Product6 from '../assets/product6.jpg';
import Product7 from '../assets/product7.jpg';
import Product8 from '../assets/product8.jpg';
import Product9 from '../assets/product9.jpg';
import Product10 from '../assets/product10.jpg';
import Product11 from '../assets/product11.jpg';
import Product12 from '../assets/product12.jpg';

import { 
  faHammer, faAward, faShoePrints, faGlobe, faPalette, faQuoteLeft 
} from '@fortawesome/free-solid-svg-icons';

export const BrandIdentity = {
  name: "Zamani Concept",
  hero: {
    heading: "Step Into Perfection: Handcrafted Luxury Footwear",
    description: "Discover premium, neatly crafted leather shoes and accessories designed for elegance and durability. From Ibadan to the world, we redefine style with every step.",
    ctaColor: "#C5A059",
  },
  contact: {
    shortDesc: "Have a specific design in mind or need help with sizing? Reach out to us today.",
    phone: "+234 816 475 2544",
    whatsapp: "https://wa.me",
    address: "Anfani Layout, opposite Anfani Motel, Off Ring Road, Ibadan, Nigeria",
    workingDays: "Mon - Sat: 9:00 AM - 6:00 PM",
    socials: {
      instagram: "https://instagram.com",
      facebook: "https://facebook.com"
    }
  },
  footer: {
    description: "A leading Nigerian fashion brand specializing in high-quality handcrafted leather footwear and accessories for the modern individual."
  }
};

export const WhyChooseUs = [
  { id: 1, title: "Handcrafted Excellence", icon: faHammer, description: "Meticulously crafted by skilled artisans for high detail." },
  { id: 2, title: "Premium Leather", icon: faAward, description: "Authentic, high-grade leather for durability and luxury." },
  { id: 3, title: "Perfect Fit", icon: faShoePrints, description: "Available in sizes 40 to 47 for maximum comfort." },
  { id: 4, title: "Global Delivery", icon: faGlobe, description: "Seamless nationwide and international shipping from Ibadan." },
  { id: 5, title: "Customization", icon: faPalette, description: "Bespoke designs tailored to your taste and color preference." }
];

export const Categories = [
  { id: 1, name: "Classic Shoes", slug: "shoes" },
  { id: 2, name: "Sandals", slug: "sandals" },
  { id: 3, name: "Slippers", slug: "slippers" },
  { id: 4, name: "Accessories", slug: "accessories" }
];

export const Products = [
  { id: 1, name: "Luxery Bespoke shoes crafted with class & precision", arrival: "top", image: Product1, price: "50,000 NGN", category: "Sandals" },
  { id: 2, name: "Available in sizes 40-46", arrival: "regular", image: Product2, price: "DM Price", category: "Slippers" },
  { id: 3, name: "Available in sizes and different shades of prints", arrival: "top", image: Product3, price: "20,000 NGN", category: "Slides" },
  { id: 4, name: "Quality handmade leather mules in sizes 40-47", arrival: "regular", image: Product4, price: "40,000 NGN", category: "Mules" },
  { id: 5, name: "Rhinestione designs available in colours and sizes", arrival: "top", image: Product5, price: "40,000 NGN", category: "Shoes" },
  { id: 6, name: "Leather Crossed mixed crock", arrival: "regular", image: Product6, price: "20,000 NGN", category: "Sandals" },
  { id: 7, name: "Berkins stock flipped crafted", arrival: "top", image: Product7, price: "30,000 NGN", category: "Shoes" },
  { id: 8, name: "Couples slides available in different shades of colour, sizes and fabrics", arrival: "regular", image: Product8, price: "25,000 NGN", category: "Slippers" },
  { id: 9, name: "Simple and classy available in colours and sizes 36-43", arrival: "top", image: Product9, price: "12,000 NGN", category: "Shoes" },
  { id: 10, name: "Black designer palm", arrival: "regular", image: Product10, price: "DM Price", category: "Sandals" },
  { id: 11, name: "Available in sizes and colours", arrival: "top", image: Product11, price: "DM Price", category: "Mules" },
  { id: 12, name: "Elite Leather Sandals", arrival: "regular", image: Product12, price: "DM Price", category: "Sandals" }
];

export const Testimonials = [
  { id: 1, name: "Olawale Johnson", location: "Ibadan", comment: "Quality is top-notch. My shoes still look new after 6 months!", icon: faQuoteLeft },
  { id: 2, name: "Sarah Adeyemi", location: "Lagos", comment: "The custom fit is perfect. Fast delivery to Lagos too.", icon: faQuoteLeft },
  { id: 3, name: "Chidi Okafor", location: "Abuja", comment: "Finally found a brand that makes stylish size 47 shoes.", icon: faQuoteLeft },
  { id: 4, name: "Tunde Bakare", location: "UK", comment: "Seamless global delivery. Get compliments everywhere in London!", icon: faQuoteLeft }
];
