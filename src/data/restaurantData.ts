import { MenuItem, GalleryItem, Review } from '../types';
import dinerAmbiance from '../assets/diner_ambiance.jpg';
import dinerExterior from '../assets/diner_exterior.jpg';
import pieGuinness from '../assets/pie_guinness.jpg';

export const RESTAURANT_INFO = {
  name: "The Green Rooster",
  tagline: "Authentic Irish Diner & Classic Fast Food in Co. Kerry",
  address: "19 Pembroke St, Tralee & Main St, Co. Kerry, Ireland",
  phone: "+353 66 712 4258",
  email: "info@thegreenrooster.ie",
  coordinates: {
    lat: 52.2711,
    lng: -9.7080
  },
  openingHours: [
    { days: "Monday - Friday", hours: "12:00 PM - 10:00 PM" },
    { days: "Saturday", hours: "12:00 PM - 10:00 PM" },
    { days: "Sunday", hours: "5:00 PM - 11:00 PM" }
  ],
  socials: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    tripadvisor: "https://tripadvisor.com"
  }
};

export const MENU_ITEMS: MenuItem[] = [
  // Burgers
  {
    id: 'b1',
    name: 'The Green Rooster Special Quarter Pounder',
    description: '100% Irish beef patty, crispy smoked bacon, melted Irish cheddar, fresh lettuce, red onion, pickles & secret Rooster sauce on a toasted brioche bun.',
    price: 7.50,
    category: 'burgers',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    calories: 780
  },
  {
    id: 'b2',
    name: 'Double Bacon Cheese Monster',
    description: 'Two juicy Irish beef patties, double rashers of bacon, double cheddar cheese, caramelized onions & smoky BBQ glaze.',
    price: 9.80,
    category: 'burgers',
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    calories: 1020
  },
  {
    id: 'b3',
    name: 'Crispy Southern Chicken Burger',
    description: 'Hand-breaded buttermilk chicken breast, spicy mayo, pickled jalapenos, crisp iceberg lettuce on a sesame seed bun.',
    price: 7.20,
    category: 'burgers',
    image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=800&q=80',
    isSpicy: true,
    calories: 710
  },
  {
    id: 'b4',
    name: 'Garden Veggie Supreme Burger',
    description: 'Grilled vegetable & spiced lentil patty, avocado spread, vegan mayo, sliced tomatoes, fresh spinach & relish.',
    price: 6.90,
    category: 'burgers',
    image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=800&q=80',
    isVegetarian: true,
    calories: 540
  },

  // Fish & Chicken
  {
    id: 'fc1',
    name: 'Traditional Irish Fish & Chips',
    description: 'Fresh Atlantic Cod dipped in crisp Guinness beer batter, served with hand-cut chunky chips, tartar sauce & lemon wedge.',
    price: 11.50,
    category: 'fish_chicken',
    image: 'https://images.unsplash.com/photo-1579208030886-b937da0925dc?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    calories: 890
  },
  {
    id: 'fc2',
    name: 'Southern Fried Chicken Bucket (4 Pcs)',
    description: 'Golden fried chicken thighs & breasts spiced with 11 herbs, served with coleslaw, garlic dip & a box of chips.',
    price: 10.90,
    category: 'fish_chicken',
    image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    calories: 940
  },
  {
    id: 'fc3',
    name: 'Crispy Chicken Tenders & Dip',
    description: '5 pieces of tender chicken breast strips in crunchy breadcrumbs with garlic mayo, curry sauce or BBQ sauce.',
    price: 6.80,
    category: 'fish_chicken',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80',
    calories: 620
  },
  {
    id: 'fc4',
    name: 'Steak & Kidney Pie with Chips',
    description: 'Old-school savory pie filled with tender beef steak, kidney & rich onion gravy, accompanied by homemade chips & mushy peas.',
    price: 8.50,
    category: 'fish_chicken',
    image: pieGuinness,
    calories: 820
  },

  // Breakfast
  {
    id: 'br1',
    name: 'Famous Kerry Breakfast Roll',
    description: 'Freshly baked baguette packed with Irish sausages, rashers, black & white pudding, fried egg & brown sauce.',
    price: 6.50,
    category: 'breakfast',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    calories: 750
  },
  {
    id: 'br2',
    name: 'Full Irish Rooster Fry-Up',
    description: '2 sausages, 2 bacon rashers, 2 fried eggs, black & white pudding, grilled tomatoes, baked beans, hash brown & toast.',
    price: 9.90,
    category: 'breakfast',
    image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=800&q=80',
    calories: 920
  },
  {
    id: 'br3',
    name: 'Dressed Hot Dog with Onions',
    description: 'Jumbo grilled pork sausage in a soft bun topped with crispy onions, mustard, ketchup & melted cheese sauce.',
    price: 5.50,
    category: 'breakfast',
    image: 'https://images.unsplash.com/photo-1619740455993-9e612b1af08a?auto=format&fit=crop&w=800&q=80',
    calories: 580
  },

  // Loaded Fries & Sides
  {
    id: 'lf1',
    name: 'Signature Taco Fries',
    description: 'Fresh hand-cut chips smothered in savory minced beef chilli, secret taco sauce & gooey melted cheddar cheese.',
    price: 6.20,
    category: 'loaded_fries',
    image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    isSpicy: true,
    calories: 680
  },
  {
    id: 'lf2',
    name: 'Garlic Cheese & Curry Chips Trio',
    description: 'Golden chips loaded with rich Irish curry sauce, creamy garlic dressing, and shredded cheddar.',
    price: 5.80,
    category: 'loaded_fries',
    image: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=800&q=80',
    isVegetarian: true,
    calories: 610
  },
  {
    id: 'lf3',
    name: 'Crispy Beer-Battered Onion Rings',
    description: '8 giant whole onion rings fried in thick beer batter served with house sweet chili dip.',
    price: 4.20,
    category: 'loaded_fries',
    image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=800&q=80',
    isVegetarian: true,
    calories: 410
  },
  {
    id: 'lf4',
    name: 'Homemade Coleslaw & Mushy Peas Combo',
    description: 'Fresh creamy cabbage coleslaw side and hot seasoned mushy peas.',
    price: 3.20,
    category: 'loaded_fries',
    image: 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&w=800&q=80',
    isVegetarian: true,
    calories: 220
  },

  // Drinks & Sweets
  {
    id: 'ds1',
    name: 'Thick Irish Cream & Vanilla Milkshake',
    description: 'Rich hand-spun ice cream milkshake topped with whipped cream and chocolate drizzle.',
    price: 4.50,
    category: 'drinks_sweets',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    calories: 480
  },
  {
    id: 'ds2',
    name: 'Salted Caramel Milkshake',
    description: 'Creamy caramel ice cream blended with crushed honeycomb and sea salt caramel sauce.',
    price: 4.80,
    category: 'drinks_sweets',
    image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=800&q=80',
    calories: 520
  },
  {
    id: 'ds3',
    name: 'Fresh Barista Coffee & Espresso',
    description: 'Locally roasted Irish coffee beans crafted into Cappuccino, Latte, or Americano.',
    price: 3.50,
    category: 'drinks_sweets',
    image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=800&q=80',
    calories: 120
  },
  {
    id: 'ds4',
    name: 'Warm Apple Crumble & Ice Cream',
    description: 'Homemade Irish bramley apple pie served warm with a scoop of vanilla bean ice cream.',
    price: 5.20,
    category: 'drinks_sweets',
    image: 'https://images.unsplash.com/photo-1568571780765-9276ac8b75a2?auto=format&fit=crop&w=800&q=80',
    isVegetarian: true,
    calories: 450
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'The Green Rooster Special Quarter Pounder',
    category: 'food',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    caption: 'Our top-rated quarter pounder burger served fresh with hand-cut chips.'
  },
  {
    id: 'g2',
    title: 'Authentic Diner Counter & Kitchen',
    category: 'ambiance',
    image: dinerAmbiance,
    caption: 'Our clean, busy kitchen and ordering counter in County Kerry.'
  },
  {
    id: 'g3',
    title: 'Guinness Batter Fish & Chips',
    category: 'food',
    image: 'https://images.unsplash.com/photo-1579208030886-b937da0925dc?auto=format&fit=crop&w=800&q=80',
    caption: 'Crispy Atlantic cod fried fresh to order with house tartar sauce.'
  },
  {
    id: 'g4',
    title: 'Signature Taco Fries Delight',
    category: 'specials',
    image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=800&q=80',
    caption: 'Famous spicy taco fries with melted Irish cheddar cheese.'
  },
  {
    id: 'g5',
    title: 'Southern Fried Chicken Feast',
    category: 'food',
    image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=800&q=80',
    caption: 'Golden hand-breaded chicken pieces spiced to perfection.'
  },
  {
    id: 'g6',
    title: 'Pembroke St Diner Exterior',
    category: 'ambiance',
    image: dinerExterior,
    caption: 'The Green Rooster store facade located on Pembroke St, Tralee.'
  },
  {
    id: 'g7',
    title: 'Famous Breakfast Roll',
    category: 'specials',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80',
    caption: 'Morning staple made with local Kerry sausages and bacon.'
  },
  {
    id: 'g8',
    title: 'Thick Hand-Spun Milkshakes',
    category: 'food',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80',
    caption: 'Classic vanilla, chocolate, and salted caramel milkshakes.'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Liam O\'Connor',
    rating: 5,
    date: '2 days ago',
    comment: 'Hands down the best Fish & Chips and Taco Fries in County Kerry! The fish was flaky, crispy, and the homemade chips are top class. Friendly staff and fast service!',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    tag: 'Verified Diner'
  },
  {
    id: 'r2',
    author: 'Siobhan McCarthy',
    rating: 5,
    date: '1 week ago',
    comment: 'The Green Rooster Quarter Pounder is legendary. Tastes like proper old-school takeaway made with high quality Irish beef. Great portion sizes too!',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    tag: 'Local Guide'
  },
  {
    id: 'r3',
    author: 'Padraig Higgins',
    rating: 5,
    date: '2 weeks ago',
    comment: 'Booked a table online for family dinner. Everything was ready on time, kids loved the chicken tenders and milkshakes. Highly recommended!',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    tag: 'Family Table'
  }
];
