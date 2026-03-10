// ============================================================
//  JUMIA ELECTRONICS — data.js
//  All product data lives here
// ============================================================

const products = [
  {
    id: 0,
    name: 'Apple iPhone 15 Pro Max 256GB Natural Titanium',
    brand: 'Apple',
    cat: 'Phones & Tablets',
    price: 159999,
    old: 246000,
    discount: 35,
    rating: 4.8,
    reviews: 1284,
    icon: '📱',
    badge: 'sale',
    desc: 'The most powerful iPhone ever. Featuring a titanium design, the A17 Pro chip, and a 48MP main camera system with 5x optical zoom. Experience all-day battery life and the brightest Super Retina XDR display.',
    storage: ['128GB', '256GB', '512GB', '1TB'],
    colors: ['Natural Titanium', 'Black Titanium', 'White Titanium', 'Blue Titanium'],
    specs: {
      Display: '6.7" Super Retina XDR',
      Chip: 'A17 Pro',
      Camera: '48MP Main, 12MP Ultra Wide',
      Battery: '4,422 mAh',
      OS: 'iOS 17',
      Weight: '221g'
    },
    reviews_data: [
      { name: 'Alice K.',  rating: 5, text: 'Absolutely amazing phone! The camera quality is breathtaking and the titanium build feels so premium.' },
      { name: 'John M.',   rating: 5, text: 'Best iPhone yet. The 5x zoom is a game changer for photography.' },
      { name: 'Sarah W.',  rating: 4, text: 'Great phone but expensive. The performance is unmatched though.' }
    ]
  },
  {
    id: 1,
    name: 'Apple MacBook Pro 14" M3 Chip 16GB/512GB Space Black',
    brand: 'Apple',
    cat: 'Laptops',
    price: 189999,
    old: 220000,
    discount: 14,
    rating: 4.9,
    reviews: 876,
    icon: '💻',
    badge: 'new',
    desc: 'The MacBook Pro 14-inch delivers game-changing performance for pros. The M3 chip with up to 18-core GPU, Liquid Retina XDR display, and up to 22 hours of battery life make this the ultimate pro laptop.',
    storage: ['512GB SSD', '1TB SSD', '2TB SSD'],
    colors: ['Space Black', 'Silver'],
    specs: {
      Display: '14.2" Liquid Retina XDR',
      Chip: 'Apple M3',
      RAM: '16GB Unified Memory',
      Storage: '512GB SSD',
      Battery: 'Up to 22 hours',
      Weight: '1.55 kg'
    },
    reviews_data: [
      { name: 'David O.', rating: 5, text: 'Incredible performance. Handles video editing and coding effortlessly.' },
      { name: 'Grace N.', rating: 5, text: 'The display is stunning. Worth every penny for professional work.' }
    ]
  },
  {
    id: 2,
    name: 'Samsung Galaxy S24 Ultra 512GB Titanium Black',
    brand: 'Samsung',
    cat: 'Phones & Tablets',
    price: 139999,
    old: 180000,
    discount: 22,
    rating: 4.7,
    reviews: 2341,
    icon: '📱',
    badge: 'sale',
    desc: 'The Galaxy S24 Ultra sets a new standard for mobile innovation with the built-in S Pen, a 200MP camera, and the brightest Galaxy display. Powered by Galaxy AI for next-level productivity and creativity.',
    storage: ['256GB', '512GB', '1TB'],
    colors: ['Titanium Black', 'Titanium Gray', 'Titanium Violet', 'Titanium Yellow'],
    specs: {
      Display: '6.8" Dynamic AMOLED 2X',
      Chip: 'Snapdragon 8 Gen 3',
      Camera: '200MP Main',
      Battery: '5,000 mAh',
      S_Pen: 'Built-in',
      OS: 'Android 14'
    },
    reviews_data: [
      { name: 'Peter M.', rating: 5, text: 'The S Pen is incredibly useful. Galaxy AI features are mind-blowing.' },
      { name: 'Linda A.', rating: 4, text: 'Great camera system but the price is steep.' }
    ]
  },
  {
    id: 3,
    name: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones',
    brand: 'Sony',
    cat: 'Accessories',
    price: 28999,
    old: 49999,
    discount: 42,
    rating: 4.9,
    reviews: 4521,
    icon: '🎧',
    badge: 'sale',
    desc: 'Industry-leading noise cancellation with Auto NC Optimizer. Up to 30 hours battery life with quick charge. Multipoint connection for two devices simultaneously. Crystal clear hands-free calling.',
    storage: [],
    colors: ['Black', 'Silver'],
    specs: {
      Driver: '30mm',
      Battery: '30 hours',
      Noise_Cancelling: 'Yes (ANC)',
      Connectivity: 'Bluetooth 5.2',
      Weight: '250g',
      Foldable: 'Yes'
    },
    reviews_data: [
      { name: 'Emma C.', rating: 5, text: 'Best noise cancelling headphones I have ever used. Worth every shilling!' },
      { name: 'Mike T.', rating: 5, text: 'Sound quality is phenomenal. The ANC is like magic.' }
    ]
  },
  {
    id: 4,
    name: 'LG 55" OLED C3 4K Smart TV 2024',
    brand: 'LG',
    cat: 'TVs & Audio',
    price: 89999,
    old: 130000,
    discount: 31,
    rating: 4.8,
    reviews: 1123,
    icon: '📺',
    badge: 'sale',
    desc: 'Experience perfect blacks, infinite contrast, and vibrant colors with LG OLED evo technology. Features α9 AI Processor 4K, Dolby Vision & Atmos, and webOS with hands-free voice control.',
    storage: [],
    colors: ['Black'],
    specs: {
      Display: '55" OLED evo',
      Resolution: '4K Ultra HD',
      HDR: 'Dolby Vision, HDR10',
      Audio: 'Dolby Atmos',
      Smart_TV: 'webOS 23',
      HDMI: '4x HDMI 2.1'
    },
    reviews_data: [
      { name: 'James O.', rating: 5, text: 'The picture quality is out of this world. OLED blacks are incredible.' },
      { name: 'Priya S.', rating: 5, text: 'Absolutely stunning TV. Gaming on this display is amazing!' }
    ]
  },
  {
    id: 5,
    name: 'Dell XPS 15 Laptop Intel Core i9 32GB/1TB RTX 4060',
    brand: 'Dell',
    cat: 'Laptops',
    price: 169999,
    old: 210000,
    discount: 19,
    rating: 4.7,
    reviews: 654,
    icon: '💻',
    badge: 'hot',
    desc: 'The Dell XPS 15 is a powerhouse for creators and professionals. Featuring the latest Intel Core i9 processor, NVIDIA RTX 4060, and a stunning 15.6" OLED display with 3.5K resolution.',
    storage: ['512GB', '1TB', '2TB'],
    colors: ['Platinum Silver', 'Graphite'],
    specs: {
      Display: '15.6" OLED 3.5K',
      Processor: 'Intel Core i9-13900H',
      RAM: '32GB DDR5',
      GPU: 'NVIDIA RTX 4060',
      Battery: '86Wh',
      Weight: '1.86 kg'
    },
    reviews_data: [
      { name: 'Robert K.', rating: 5, text: 'Blazing fast for video editing. The OLED display is gorgeous.' },
      { name: 'Amina H.',  rating: 4, text: 'Great laptop but runs hot under heavy load. Still worth it.' }
    ]
  },
  {
    id: 6,
    name: 'Canon EOS R6 Mark II Mirrorless Camera Body',
    brand: 'Canon',
    cat: 'Cameras',
    price: 199999,
    old: 245000,
    discount: 18,
    rating: 4.8,
    reviews: 389,
    icon: '📷',
    badge: 'new',
    desc: 'The EOS R6 Mark II delivers exceptional image quality with a 40.2MP full-frame CMOS sensor, DIGIC X processor, 8-stop in-body stabilization, and 6K RAW video recording capability.',
    storage: [],
    colors: ['Black'],
    specs: {
      Sensor: '40.2MP Full-Frame CMOS',
      Processor: 'DIGIC X',
      AF_Points: '1,053',
      Video: '6K RAW',
      Stabilization: '8-stop IBIS',
      Battery: 'Approx. 760 shots'
    },
    reviews_data: [
      { name: 'Wanjiku J.', rating: 5, text: 'Professional grade camera. The autofocus is lightning fast.' },
      { name: 'Carlos M.',  rating: 5, text: 'Outstanding image quality and video performance.' }
    ]
  },
  {
    id: 7,
    name: 'Apple iPad Pro 12.9" M2 Chip 256GB Wi-Fi',
    brand: 'Apple',
    cat: 'Phones & Tablets',
    price: 119999,
    old: 145000,
    discount: 17,
    rating: 4.8,
    reviews: 1876,
    icon: '📱',
    badge: 'new',
    desc: 'iPad Pro features the M2 chip for next-level performance. With the Liquid Retina XDR display, Apple Pencil hover, Wi-Fi 6E, and up to 16GB RAM, this is the most capable iPad ever.',
    storage: ['128GB', '256GB', '512GB', '1TB', '2TB'],
    colors: ['Space Gray', 'Silver'],
    specs: {
      Display: '12.9" Liquid Retina XDR',
      Chip: 'Apple M2',
      RAM: '8GB',
      Storage: '256GB',
      Camera: '12MP Wide + 10MP Ultra Wide',
      Battery: '40.88 Wh'
    },
    reviews_data: [
      { name: 'Nancy W.', rating: 5, text: 'Perfect for creative work and note-taking. The display is just breathtaking.' },
      { name: 'Tom B.',   rating: 4, text: 'Expensive but worth it for professional use.' }
    ]
  },
  {
    id: 8,
    name: 'Sony PlayStation 5 Console + 2 DualSense Controllers',
    brand: 'Sony',
    cat: 'Gaming',
    price: 64999,
    old: 75000,
    discount: 13,
    rating: 4.9,
    reviews: 5621,
    icon: '🎮',
    badge: 'hot',
    desc: 'PlayStation 5 delivers lightning-fast loading with its custom SSD, breathtaking immersive gaming with Tempest 3D AudioTech, and haptic feedback with adaptive triggers in the DualSense controller.',
    storage: ['825GB SSD'],
    colors: ['White'],
    specs: {
      CPU: 'AMD Ryzen Zen 2',
      GPU: 'AMD RDNA 2',
      RAM: '16GB GDDR6',
      Storage: '825GB SSD',
      Resolution: 'Up to 8K',
      Frame_Rate: 'Up to 120fps'
    },
    reviews_data: [
      { name: 'Kevin O.',  rating: 5, text: 'Mind-blowing gaming experience. The haptic feedback is next level!' },
      { name: 'Fatima A.', rating: 5, text: 'Best gaming console ever. Loads games almost instantly.' }
    ]
  },
  {
    id: 9,
    name: 'Samsung 65" Neo QLED 4K Smart TV QN85B',
    brand: 'Samsung',
    cat: 'TVs & Audio',
    price: 114999,
    old: 150000,
    discount: 23,
    rating: 4.7,
    reviews: 892,
    icon: '📺',
    badge: 'sale',
    desc: 'Neo QLED uses Quantum Mini LEDs to deliver precise backlight control and pure, powerful brightness. With Neo Quantum Processor 4K and Object Tracking Sound+, experience entertainment like never before.',
    storage: [],
    colors: ['Black'],
    specs: {
      Display: '65" Neo QLED',
      Resolution: '4K UHD',
      HDR: 'Quantum HDR 24x',
      Audio: 'Object Tracking Sound+',
      Smart_TV: 'Tizen OS',
      Gaming: '144Hz, FreeSync Premium Pro'
    },
    reviews_data: [
      { name: 'Victor N.', rating: 5, text: 'Incredible display. Gaming performance is top notch.' },
      { name: 'Ruth K.',   rating: 4, text: 'Beautiful picture and great smart TV features.' }
    ]
  },
  {
    id: 10,
    name: 'Xiaomi Redmi Note 13 Pro+ 256GB Midnight Black',
    brand: 'Xiaomi',
    cat: 'Phones & Tablets',
    price: 34999,
    old: 42000,
    discount: 17,
    rating: 4.5,
    reviews: 3241,
    icon: '📱',
    badge: 'new',
    desc: 'Redmi Note 13 Pro+ features a 200MP triple camera, 120W HyperCharge that charges 0-100% in 19 minutes, and a 6.67" AMOLED display with Dolby Vision and 120Hz refresh rate.',
    storage: ['256GB', '512GB'],
    colors: ['Midnight Black', 'Glacier White', 'Aurora Purple'],
    specs: {
      Display: '6.67" AMOLED',
      Processor: 'MediaTek Dimensity 7200 Ultra',
      Camera: '200MP Main',
      Battery: '5,000 mAh',
      Charging: '120W HyperCharge',
      OS: 'MIUI 14'
    },
    reviews_data: [
      { name: 'Brian A.', rating: 5, text: 'Amazing camera at this price point. 120W charging is insanely fast!' },
      { name: 'Janet M.', rating: 4, text: 'Great mid-range phone with premium features.' }
    ]
  },
  {
    id: 11,
    name: 'Apple Watch Series 9 GPS 45mm Midnight Aluminium',
    brand: 'Apple',
    cat: 'Wearables',
    price: 49999,
    old: 58000,
    discount: 14,
    rating: 4.8,
    reviews: 2156,
    icon: '⌚',
    badge: 'new',
    desc: 'Apple Watch Series 9 is the most powerful Apple Watch ever with the new S9 chip, double tap gesture, always-on Retina display, advanced health sensors and up to 18 hours battery life.',
    storage: [],
    colors: ['Midnight', 'Starlight', 'Product Red', 'Pink', 'Silver'],
    specs: {
      Display: '45mm Always-On Retina',
      Chip: 'S9 SiP',
      Health: 'Blood Oxygen, ECG, Temperature',
      GPS: 'Yes',
      Water_Resistance: '50m',
      Battery: '18 hours'
    },
    reviews_data: [
      { name: 'Stella J.', rating: 5, text: 'Best smartwatch on the market. Health tracking is incredibly accurate.' },
      { name: 'Derek O.', rating: 5, text: 'The new double tap gesture is really convenient.' }
    ]
  },
  {
    id: 12,
    name: 'HP Spectre x360 14" 2-in-1 Laptop Intel Core i7 16GB',
    brand: 'HP',
    cat: 'Laptops',
    price: 124999,
    old: 155000,
    discount: 19,
    rating: 4.6,
    reviews: 521,
    icon: '💻',
    badge: 'hot',
    desc: 'The HP Spectre x360 14 is a versatile 2-in-1 with a stunning 3K OLED display, Intel Core i7 processor, and 360-degree hinge. Includes HP rechargeable MPP2.0 Tilt Pen for creative work.',
    storage: ['512GB', '1TB'],
    colors: ['Nightfall Black', 'Natural Silver'],
    specs: {
      Display: '14" 3K OLED Touch',
      Processor: 'Intel Core i7-1355U',
      RAM: '16GB LPDDR5',
      Storage: '512GB SSD',
      Battery: '66Wh',
      Weight: '1.42 kg'
    },
    reviews_data: [
      { name: 'Irene W.', rating: 5, text: 'Beautiful laptop that converts to a tablet. Great for presentations.' },
      { name: 'Paul N.',  rating: 4, text: 'OLED display is stunning. Battery life could be better.' }
    ]
  },
  {
    id: 13,
    name: 'DJI Mini 4 Pro Drone Fly More Combo (RC 2)',
    brand: 'DJI',
    cat: 'Cameras',
    price: 84999,
    old: 98000,
    discount: 13,
    rating: 4.8,
    reviews: 312,
    icon: '🚁',
    badge: 'new',
    desc: 'DJI Mini 4 Pro offers omnidirectional obstacle sensing, 4K/60fps video, and 20km transmission range — all in a sub-249g foldable design. Includes RC 2 controller with built-in screen.',
    storage: [],
    colors: ['Platinum Gray'],
    specs: {
      Weight: '<249g',
      Camera: '1/1.3" CMOS, 48MP',
      Video: '4K/60fps HDR',
      Battery: '34 min flight time',
      Transmission: '20km O4',
      Obstacle_Sensing: 'Omnidirectional'
    },
    reviews_data: [
      { name: 'George A.',    rating: 5, text: 'Best mini drone on the market. Image quality is professional grade.' },
      { name: 'Catherine M.', rating: 5, text: 'The obstacle avoidance and image quality are incredible.' }
    ]
  },
  {
    id: 14,
    name: 'Google Nest Hub Max 10" Smart Display with Google Home',
    brand: 'Google',
    cat: 'Smart Home',
    price: 18999,
    old: 24000,
    discount: 21,
    rating: 4.5,
    reviews: 876,
    icon: '🏡',
    badge: 'hot',
    desc: 'Control your smart home with your voice and the 10" HD touchscreen display. Built-in Nest Cam lets you check in from anywhere. Works with thousands of smart devices.',
    storage: [],
    colors: ['Chalk', 'Charcoal'],
    specs: {
      Display: '10" HD',
      Camera: '6.5MP with Face Match',
      Audio: 'Stereo speakers, 3 mics',
      Connectivity: 'Wi-Fi, Bluetooth',
      Smart_Home: 'Google Home',
      Assistant: 'Google Assistant'
    },
    reviews_data: [
      { name: 'Susan K.', rating: 4, text: 'Great smart display. Makes managing smart home devices very easy.' },
      { name: 'Henry O.', rating: 5, text: 'The built-in camera is great for video calls and home monitoring.' }
    ]
  },
  {
    id: 15,
    name: 'Bose QuietComfort Ultra Earbuds Wireless ANC',
    brand: 'Bose',
    cat: 'Accessories',
    price: 24999,
    old: 32000,
    discount: 22,
    rating: 4.7,
    reviews: 1543,
    icon: '🎵',
    badge: 'hot',
    desc: 'Bose QuietComfort Ultra Earbuds deliver world-class noise cancellation and immersive spatial audio. CustomTune technology automatically personalizes sound and ANC to your ear shape.',
    storage: [],
    colors: ['Black', 'White Smoke', 'Moonstone Blue'],
    specs: {
      Driver: 'Custom Bose',
      ANC: 'World-class',
      Battery: '6hrs + 18hrs case',
      Connectivity: 'Bluetooth 5.3',
      Water_Resistance: 'IPX4',
      Spatial_Audio: 'Bose Immersive Audio'
    },
    reviews_data: [
      { name: 'Angela M.',  rating: 5, text: 'Best earbuds I have ever owned. The sound quality is heavenly.' },
      { name: 'Francis K.', rating: 5, text: 'ANC is incredible. Commuting with these on is a joy.' }
    ]
  }
];

// Brand list for the home page
const brands = [
  { name: 'Apple',      cat: 'Phones & Tablets' },
  { name: 'Samsung',    cat: 'Phones & Tablets' },
  { name: 'Sony',       cat: 'Accessories'       },
  { name: 'Dell',       cat: 'Laptops'           },
  { name: 'HP',         cat: 'Laptops'           },
  { name: 'LG',         cat: 'TVs & Audio'       },
  { name: 'Xiaomi',     cat: 'Phones & Tablets'  },
  { name: 'Lenovo',     cat: 'Laptops'           },
  { name: 'PlayStation',cat: 'Gaming'            },
  { name: 'Bose',       cat: 'Accessories'       },
];
