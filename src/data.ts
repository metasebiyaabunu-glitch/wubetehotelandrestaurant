import heroImage from './assets/images/wubete_hero_1784408081572.jpg';
import dishImage from './assets/images/wubete_dish_1784408096963.jpg';
import roomImage from './assets/images/wubete_room_1784408112114.jpg';
import { MenuItem, RoomType, Review } from './types';

export { heroImage, dishImage, roomImage };

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'm1',
    name: 'Wubete Premium Raw Beef (Tere Siga)',
    category: 'signature',
    price: 480,
    description: 'Expertly selected fresh cuts of premium local beef, carved on-site and served raw with house-made Awaze spicy paste, senafich (mustard dip), and Mitmita chili. A signature delicacy highly praised by regular visitors!',
    image: dishImage,
    isSignature: true,
    spicyLevel: 2
  },
  {
    id: 'm2',
    name: 'Special Minced Kitfo',
    category: 'signature',
    price: 520,
    description: 'Freshly minced lean beef kneaded with premium Niter Kibbeh (spiced clarified butter) and hot Mitmita chili. Served rare (Tire), medium (Leba-Leba), or well done, accompanied by Ayibe (herbed cottage cheese) and Gomen (collard greens).',
    image: dishImage,
    isSignature: true,
    spicyLevel: 2
  },
  {
    id: 'm3',
    name: 'Arba Minch Fish Tibs',
    category: 'ethiopian',
    price: 410,
    description: 'Crispy pan-fried cubes of fresh Nile Perch, sourced directly from the local Lake Chamo. Seasoned with garlic, rosemary, and green chilies, served alongside soft Injera and fresh lime.',
    image: dishImage,
    isSignature: false,
    spicyLevel: 1
  },
  {
    id: 'm4',
    name: 'Spicy Beef Tibs (Sizzling)',
    category: 'ethiopian',
    price: 460,
    description: 'Tender beef strips sautéed with onions, garlic, jalapeños, and fresh rosemary. Served sizzling hot in a traditional clay pot (Shekla) with warm Injera.',
    isSignature: false,
    spicyLevel: 2
  },
  {
    id: 'm5',
    name: 'Wubete Beyaynetu (Mixed Vegan Platter)',
    category: 'ethiopian',
    price: 350,
    description: 'A colorful palette of local vegetarian dishes: spicy red lentil stew (Misir Wat), yellow split peas (Ater Kik), slow-cooked cabbage and carrots (Atkilt Wat), Shiro, and spinach on dynamic Injera.',
    isSignature: false,
    spicyLevel: 1
  },
  {
    id: 'm6',
    name: 'Traditional Doro Wat',
    category: 'ethiopian',
    price: 580,
    description: 'A festive, richly layered chicken stew slow-cooked with organic onions and red hot Berbere spice for 12 hours. Served with a tender chicken leg, hard-boiled egg, and Ayibe (cottage cheese).',
    isSignature: false,
    spicyLevel: 3
  },
  {
    id: 'm7',
    name: 'Charcoal Grilled Ribeye Steak',
    category: 'foreign',
    price: 680,
    description: 'Tender local premium beef ribeye grilled over open charcoal, served with golden French fries or garlic mashed potatoes, steamed vegetables, and rich pepper sauce.',
    isSignature: false,
    spicyLevel: 0
  },
  {
    id: 'm8',
    name: 'Golden Fish Cutlet',
    category: 'foreign',
    price: 430,
    description: 'Deep-fried breaded Nile Perch fillets. Crispy on the outside, flaky and tender on the inside. Served with a side of French fries and fresh homemade tartar sauce.',
    isSignature: false,
    spicyLevel: 0
  },
  {
    id: 'm9',
    name: 'Penne Arrabbiata Pasta',
    category: 'foreign',
    price: 380,
    description: 'Penne tossed in a spicy, rich garlic tomato sauce, topped with shaved fresh parmesan cheese, fresh parsley, and extra virgin olive oil.',
    isSignature: false,
    spicyLevel: 1
  },
  {
    id: 'm10',
    name: 'Traditional Sweet Tej (Honey Wine)',
    category: 'drinks',
    price: 130,
    description: 'Authentic house-brewed Ethiopian honey wine, sweet and slightly effervescent. Traditionally served in a glass flask (Berele). Perfect pairing for Kitfo and Raw Beef.',
    isSignature: true,
    spicyLevel: 0
  },
  {
    id: 'm11',
    name: 'Local Layered Fruit Juice (Avocado & Mango)',
    category: 'drinks',
    price: 150,
    description: 'Thick, creamy layers of fresh local organic avocado and sweet golden mango, squeezed fresh. Served with a squeeze of fresh lime juice and Vimto splash.',
    isSignature: false,
    spicyLevel: 0
  },
  {
    id: 'm12',
    name: 'Cold St. George or Habesha Lager Beer',
    category: 'drinks',
    price: 90,
    description: 'Enjoy a ice-cold crisp local lager beer, the perfect refresher after a sightseeing trip in Nechisar or the Forty Springs.',
    isSignature: false,
    spicyLevel: 0
  }
];

export const ROOMS: RoomType[] = [
  {
    id: 'r1',
    name: 'Cozy Single Room',
    pricePerNight: 1500,
    description: 'Perfect for solo adventurers, researchers, or business travelers. A comfortable and well-lit room featuring a plush single bed, dedicated work desk, modern private en-suite bathroom, high-speed Wi-Fi, and garden view.',
    capacity: 1,
    amenities: ['High-speed Wi-Fi', 'En-suite Bathroom', 'Work Desk', 'Garden View', 'Daily Housekeeping', 'Hot Water'],
    image: roomImage,
    available: true
  },
  {
    id: 'r2',
    name: 'Standard Double Room',
    pricePerNight: 2400,
    description: 'A spacious and comfortable double room ideal for couples or families. Equipped with a comfortable queen-size bed with crisp premium linens, private bathroom, satellite TV, bedside sockets, and high-speed Wi-Fi.',
    capacity: 2,
    amenities: ['Queen-size Bed', 'High-speed Wi-Fi', 'Satellite TV', 'Hot Water Shower', 'Desk & Chair', 'Complimentary Bottled Water'],
    image: roomImage,
    available: true
  },
  {
    id: 'r3',
    name: 'Deluxe Rift Valley Scenic Suite',
    pricePerNight: 3600,
    description: 'Experience Arba Minch in luxury. This premium corner room features a plush King-size bed, private wooden balcony overlooking the Shecha neighborhood and Rift Valley foothills, seating area, writing desk, minibar, and premium luxury toiletries.',
    capacity: 2,
    amenities: ['King-size Bed', 'Scenic Balcony', 'Lounge Seating', 'Mini Fridge / Bar', 'Complimentary Breakfast', 'Luxury Toiletries', 'Smart TV'],
    image: roomImage,
    available: true
  }
];

export const REVIEWS_DATA: Review[] = [
  {
    id: 'v1',
    author: 'Visitor Update',
    rating: 5,
    date: '3 weeks ago',
    comment: 'Wubete Hotel is one of the most comfortable spots in Arba Minch! Great location, cozy rooms, nice atmosphere, and top service from well-trained staff. They serve delicious Ethiopian & foreign dishes. Try their fresh raw beef!',
    source: 'Visitor',
    edited: true
  },
  {
    id: 't1',
    author: 'lukasbQ5449EY',
    rating: 4,
    date: 'a month ago',
    comment: 'We are regulars and like the atmosphere here. The staff are very friendly. In the evenings the music from outside is sometimes a bit disturbing but overall we highly recommend Wubete for the service and excellent food.',
    source: 'Tripadvisor'
  },
  {
    id: 'g1',
    author: 'Solomon Tesfaye',
    rating: 5,
    date: '2 weeks ago',
    comment: 'The absolute best raw beef (Tere Siga) and fresh Kitfo in Arba Minch! Cut right before your eyes and super high quality. Staff is extremely polite and well-trained. The garden patio is a great place to unwind.',
    source: 'Google'
  },
  {
    id: 'g2',
    author: 'Elena Rostova',
    rating: 4,
    date: '3 weeks ago',
    comment: 'Cozy and clean room with stable hot water. The location in Shecha is great—nice breeze and safe neighborhood. Highly enjoyed the local avocado juice and fresh Nile Perch fish cutlets.',
    source: 'Google'
  },
  {
    id: 't2',
    author: 'Dawit K.',
    rating: 5,
    date: '2 months ago',
    comment: 'Very professional hospitality. Rates are incredibly reasonable and the food is delicious. They accommodated our tour group with wonderful service. Make sure to try the honey wine (Tej)!',
    source: 'Tripadvisor'
  }
];

export const LANDMARKS = [
  { name: 'Arba Minch Airport (AMH)', distance: '4.5 km', duration: '12 mins drive' },
  { name: 'Forty Springs (Limat)', distance: '1.2 km', duration: '4 mins drive / 15 mins walk' },
  { name: 'Nechisar National Park Entrance', distance: '3.0 km', duration: '8 mins drive' },
  { name: 'Lake Chamo Boat Rental', distance: '6.5 km', duration: '15 mins drive' },
  { name: 'Sikela Neighborhood (Lower Town)', distance: '2.5 km', duration: '6 mins drive' }
];
