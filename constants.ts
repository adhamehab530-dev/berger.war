
import { Category, MenuItem, Language, LocalizedString, Ingredient } from './types';

export const BRAND_NAME = 'WAR BERGER';

export const UI_TRANSLATIONS: Record<string, Record<Language, string>> = {
  hero_tag: { ar: 'نظام نشط: حصص تكتيكية', en: 'System Active: Tactical Rations' },
  hero_title_1: { ar: 'JOIN THE', en: 'JOIN THE' },
  hero_desc: { ar: 'أقوى ترسانة برجر في المنطقة. الاستسلام ليس خياراً.. الجوع هو العدو.', en: 'The strongest burger arsenal in the region. Surrender is not an option. Hunger is the enemy.' },
  open_armory: { ar: 'افتح المخزن', en: 'Open Armory' },
  strategic_inventory: { ar: 'المخزن العسكري', en: 'Strategic Inventory' },
  all_units: { ar: 'كل الوحدات', en: 'All Units' },
  add_to_arsenal: { ar: 'أضف للترسانة', en: 'Add to Arsenal' },
  cart_title: { ar: 'ترسانتك', en: 'Your Arsenal' },
  cart_empty: { ar: 'الترسانة فارغة يا جندي!', en: 'Arsenal empty, soldier!' },
  delivery_coords: { ar: 'إحداثيات التوصيل (العنوان بالتفصيل)', en: 'Delivery Coordinates (Address Details)' },
  delivery_placeholder: { ar: 'أدخل عنوانك بدقة لإيصال الدعم...', en: 'Enter your address accurately for support deployment...' },
  addr_short: { ar: 'الإحداثيات غير كافية! (أدخل عنواناً أطول)', en: 'Coordinates insufficient! (Enter longer address)' },
  total_ammo: { ar: 'إجمالي الذخيرة', en: 'Total Ammo' },
  enter_addr_first: { ar: 'أدخل العنوان أولاً', en: 'Enter Address First' },
  deploy_forces: { ar: 'نشر القوات (طلب)', en: 'Deploy Forces (Order)' },
  ops_center: { ar: 'مركز العمليات', en: 'Operations Center' },
  hq_command: { ar: 'مركز القيادة', en: 'HQ Command' },
  active_service: { ar: 'الحالة: في الخدمة', en: 'Status: Active Service' },
  elite_rations: { ar: 'وحدة الحصص النخبوية', en: 'Elite Rations Unit' },
  mission_complete: { ar: 'تمت المهمة', en: 'Mission Complete' },
  order_success_msg: { ar: 'تم استلام إحداثياتك بنجاح. فرقة الإسناد تتحرك الآن باتجاه موقعك لتصفية الجوع.', en: 'Your coordinates received successfully. The Support Squad is now moving to your location to eliminate hunger.' },
  return_to_front: { ar: 'العودة للجبهة', en: 'Return to Front' },
  footer_mission: { ar: 'مهمتنا هي القضاء على الجوع بأقصى قوة ممكنة. جودة قتالية، طعم انفجاري، وخدمة صاعقة من قلب حصون برجر وور.', en: 'Our mission is to eliminate hunger with maximum force. Combat quality, explosive taste, and lightning service from the heart of War Berger fortresses.' },
  support_sector: { ar: 'قطاع الدعم والاتصالات', en: 'Support & Communications' },
  hotline: { ar: 'الخط الساخن', en: 'Hotline' },
  whatsapp: { ar: 'واتساب العمليات', en: 'Ops WhatsApp' },
  ops_hq: { ar: 'مقر العمليات', en: 'Operations HQ' },
  location: { ar: 'مصر الجديدة - شارع السبق', en: 'Heliopolis - El Sebak St' },
  language_sector: { ar: 'قطاع اللغة', en: 'Language Sector' },
  lang_ar: { ar: 'العربية', en: 'Arabic' },
  lang_en: { ar: 'الإنجليزية', en: 'English' },
  commander_mood: { ar: 'كيف المعنويات؟ (المزاج)', en: 'How is the morale? (Mood)' },
  commander_mood_placeholder: { ar: 'مثلاً: منتصر، محطم، جائع جداً...', en: 'e.g., Victorious, crushed, starving...' },
  commander_fuel: { ar: 'مخزون الوقود؟ (مستوى الجوع)', en: 'Fuel level? (Hunger Level)' },
  commander_snacks: { ar: 'مقرمشات', en: 'Snacks' },
  commander_brutal: { ar: 'همجية', en: 'Brutal' },
  commander_call: { ar: 'اطلب خطة الهجوم', en: 'Request Attack Plan' },
  commander_calling: { ar: 'جاري الاتصال بالقائد...', en: 'Contacting Commander...' },
  commander_new_orders: { ar: 'طلب أوامر جديدة', en: 'Request New Orders' },
  tsu_ready: { ar: 'وحدة الدعم التكتيكي (TSU) جاهزة لتلقي بلاغاتك. ما هي إحداثياتك؟', en: 'Tactical Support Unit (TSU) ready for reports. What are your coordinates?' },
  tsu_header: { ar: 'وحدة الدعم التكتيكي', en: 'Tactical Support Unit' },
  tsu_sector: { ar: 'قطاع اتصالات العملاء', en: 'Customer Comms Sector' },
  tsu_placeholder: { ar: 'اكتب رسالتك للمقر...', en: 'Type your message to HQ...' },
  tsu_decoding: { ar: 'جاري فك التشفير...', en: 'Decoding...' },
  item_components: { ar: 'مكونات السلاح', en: 'Weapon Components' },
  back_to_armory: { ar: 'العودة للمخزن', en: 'Back to Armory' },
  mandatory_component: { ar: 'أساسي', en: 'Core' },
  removed_tag: { ar: 'بدون:', en: 'Without:' },
  extra_tag: { ar: 'إضافة:', en: 'Extra:' },
  upgrade_unit: { ar: 'تطوير الوحدة', en: 'Unit Upgrade' }
};

export const CATEGORY_TRANSLATIONS: Record<string, LocalizedString> = {
  [Category.BURGERS]: { ar: 'مدفعية ثقيلة', en: 'Heavy Artillery' },
  [Category.SIDES]: { ar: 'أسلحة جانبية', en: 'Side Arms' },
  [Category.DRINKS]: { ar: 'ذخيرة سائلة', en: 'Liquid Ammunition' },
  [Category.DESSERTS]: { ar: 'الضربة القاضية', en: 'The Knockout' },
  [Category.OFFERS]: { ar: 'عروض القوات الخاصة', en: 'Special Forces Offers' }
};

export const MENU_ITEMS: MenuItem[] = [
  // --- BURGERS (Heavy Artillery) ---
  {
    id: 'b1',
    name: { ar: 'الدبابة (The Tank)', en: 'The Tank' },
    description: { ar: 'ثلاث قطع لحم مشوية على اللهب، ثلاث طبقات جبنة شيدر، بصل مكرمل، وصوص بليتز السري.', en: 'Triple flame-grilled beef, triple cheddar, caramelized onions, and secret Blitz sauce.' },
    ingredients: [
      { id: 'beef', name: { ar: 'قطع لحم بقري فاخر', en: 'Premium Beef Patties' }, isCore: true, pricePerExtra: 85 },
      { id: 'cheese', name: { ar: 'جبن شيدر ذائبة', en: 'Cheddar Cheese Slices' }, isCore: false, pricePerExtra: 25 },
      { id: 'onions', name: { ar: 'بصل مكرمل بالزبدة', en: 'Caramelized Onions' }, isCore: false, pricePerExtra: 15 },
      { id: 'sauce', name: { ar: 'صوص بليتز السري', en: 'Secret Blitz Sauce' }, isCore: false, pricePerExtra: 10 },
      { id: 'lettuce', name: { ar: 'خس كابوتشا طازج', en: 'Fresh Iceberg Lettuce' }, isCore: false, pricePerExtra: 5 }
    ],
    price: 320,
    category: Category.BURGERS,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop',
    spicyLevel: 1,
    calories: 1250
  },
  {
    id: 'b6',
    name: { ar: 'الكوماندوز (The Commando)', en: 'The Commando' },
    description: { ar: 'ساندوتش المهمات الصعبة: لحم بقري مدخن، جبنة سويسرية، مع طبقة من المشروم البري.', en: 'Mission Critical: Smoked beef, Swiss cheese, and wild mushroom topping.' },
    ingredients: [
      { id: 'beef', name: { ar: 'لحم بقري مدخن', en: 'Smoked Beef Patty' }, isCore: true, pricePerExtra: 90 },
      { id: 'mushroom', name: { ar: 'مشروم بري سوتيه', en: 'Wild Sautéed Mushroom' }, isCore: false, pricePerExtra: 35 },
      { id: 'swiss', name: { ar: 'جبنة سويسرية', en: 'Swiss Cheese' }, isCore: false, pricePerExtra: 30 },
      { id: 'mayo', name: { ar: 'مايونيز مدخن', en: 'Smoky Mayo' }, isCore: false, pricePerExtra: 10 }
    ],
    price: 295,
    category: Category.BURGERS,
    image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?q=80&w=800&auto=format&fit=crop',
    spicyLevel: 0,
    calories: 950
  },
  {
    id: 'b7',
    name: { ar: 'عاصفة الصحراء', en: 'Desert Storm' },
    description: { ar: 'انفجار من الطعم الحار: دجاج مقرمش، صوص شيبوتلي، جالابينو، وحلقات بصل بركانية.', en: 'Spicy blast: Crispy chicken, Chipotle sauce, Jalapenos, and volcanic onion rings.' },
    ingredients: [
      { id: 'chicken', name: { ar: 'صدر دجاج مقلي حار', en: 'Spicy Fried Chicken' }, isCore: true, pricePerExtra: 75 },
      { id: 'jalapeno', name: { ar: 'جالابينو مكسيكي', en: 'Mexican Jalapeño' }, isCore: false, pricePerExtra: 15 },
      { id: 'chipotle', name: { ar: 'صوص شيبوتلي حار', en: 'Spicy Chipotle Sauce' }, isCore: false, pricePerExtra: 15 },
      { id: 'onion_rings', name: { ar: 'حلقات بصل مقرمشة', en: 'Crispy Onion Rings' }, isCore: false, pricePerExtra: 20 }
    ],
    price: 275,
    category: Category.BURGERS,
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=800&auto=format&fit=crop',
    spicyLevel: 3,
    calories: 1100
  },

  // --- SIDES (Side Arms) ---
  {
    id: 's1',
    name: { ar: 'بطاطس الشظايا', en: 'Shrapnel Fries' },
    description: { ar: 'بطاطس كريسبي مغطاة باللحم المقطع، جبنة ناتشو ذائبة، وبصل أخضر.', en: 'Crispy fries topped with minced beef, melted nacho cheese, and green onions.' },
    ingredients: [
      { id: 'fries', name: { ar: 'بطاطس مقلية كريسبي', en: 'Crispy Fries' }, isCore: true, pricePerExtra: 40 },
      { id: 'beef', name: { ar: 'لحم بقري مفروم متبل', en: 'Seasoned Minced Beef' }, isCore: true, pricePerExtra: 50 },
      { id: 'cheese', name: { ar: 'جبنة ناتشو غنية', en: 'Rich Nacho Cheese' }, isCore: false, pricePerExtra: 25 }
    ],
    price: 145,
    category: Category.SIDES,
    image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?q=80&w=800&auto=format&fit=crop'
  },

  // --- DRINKS (Liquid Ammunition) ---
  {
    id: 'd1',
    name: { ar: 'أدرينالين تكتيكي (Red Bull)', en: 'Tactical Adrenaline' },
    description: { ar: 'وقود الطيارين المقطر في المعامل الحربية. يمنحك جوانح قتالية.', en: 'Pilot fuel distilled in war labs. Gives you combat wings.' },
    ingredients: [],
    price: 65,
    category: Category.DRINKS,
    image: 'https://images.unsplash.com/photo-1543253687-c931c8e01820?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'd2',
    name: { ar: 'السلاح الكيميائي (Blue Lagoon)', en: 'Chemical Weapon' },
    description: { ar: 'مزيج منعش من الليمون والنعناع مع لون أزرق مشع لإعادة شحن طاقتك.', en: 'Refreshing mix of lemon and mint with radioactive blue color to recharge.' },
    ingredients: [
      { id: 'mint', name: { ar: 'نعناع طازج', en: 'Fresh Mint' }, isCore: false, pricePerExtra: 5 },
      { id: 'ice', name: { ar: 'ثلج مكثف', en: 'Extra Ice' }, isCore: false, pricePerExtra: 0 }
    ],
    price: 55,
    category: Category.DRINKS,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'd3',
    name: { ar: 'وقود المحركات (Iced Coffee)', en: 'Engine Fuel' },
    description: { ar: 'قهوة مثلجة قوية جداً للبقاء مستيقظاً في نوبات الحراسة الليلية.', en: 'Extra strong iced coffee to stay awake during night guard shifts.' },
    ingredients: [
      { id: 'espresso', name: { ar: 'جرعة إضافية من القهوة', en: 'Extra Espresso Shot' }, isCore: false, pricePerExtra: 20 },
      { id: 'caramel', name: { ar: 'صوص كراميل', en: 'Caramel Syrup' }, isCore: false, pricePerExtra: 10 }
    ],
    price: 75,
    category: Category.DRINKS,
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=800&auto=format&fit=crop'
  },

  // --- DESSERTS (The Knockout) ---
  {
    id: 'ds1',
    name: { ar: 'قذيفة المولوتوف الحلوة', en: 'Sweet Molotov Shell' },
    description: { ar: 'مولتن كيك محشو بحمم الشوكولاتة المنصهرة، يقدم مع آيس كريم الفانيليا البارد.', en: 'Molten cake with lava chocolate, served with cold vanilla ice cream.' },
    ingredients: [
      { id: 'cake', name: { ar: 'مولتن كيك شوكولاتة', en: 'Chocolate Molten Cake' }, isCore: true, pricePerExtra: 40 },
      { id: 'icecream', name: { ar: 'آيس كريم فانيليا', en: 'French Vanilla Ice Cream' }, isCore: false, pricePerExtra: 25 }
    ],
    price: 110,
    category: Category.DESSERTS,
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'ds2',
    name: { ar: 'قنبلة الكراميل المنشطرة', en: 'Caramel Fission Bomb' },
    description: { ar: 'تشيز كيك غارقة في صوص الكراميل المملح وقطع البسكويت المقرمش.', en: 'Cheesecake drowned in salted caramel sauce and crispy biscuit chunks.' },
    ingredients: [
      { id: 'caramel', name: { ar: 'كراميل إضافي', en: 'Extra Caramel' }, isCore: false, pricePerExtra: 15 },
      { id: 'biscuits', name: { ar: 'بسكويت زيادة', en: 'More Biscuits' }, isCore: false, pricePerExtra: 10 }
    ],
    price: 125,
    category: Category.DESSERTS,
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'ds3',
    name: { ar: 'راية الاستسلام البيضاء', en: 'The White Flag' },
    description: { ar: 'كيكة الحليب والزعفران الباردة. الطريقة الوحيدة للاستسلام بسلام بعد المعركة.', en: 'Cold Milk and Saffron Cake. The only peaceful way to surrender after battle.' },
    ingredients: [
      { id: 'milk', name: { ar: 'حليب مكثف إضافي', en: 'Extra Condensed Milk' }, isCore: false, pricePerExtra: 15 }
    ],
    price: 135,
    category: Category.DESSERTS,
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?q=80&w=800&auto=format&fit=crop'
  },

  // --- SPECIAL FORCES OFFERS ---
  {
    id: 'o1',
    name: { ar: 'عملية: الاقتحام الشامل', en: 'Operation: Total Assault' },
    description: { ar: 'وجبة متكاملة للقادة: ساندوتش الدبابة + بطاطس الشظايا + أدرينالين تكتيكي + قذيفة المولوتوف الحلوة.', en: 'Complete Commander Meal: The Tank Burger + Shrapnel Fries + Tactical Adrenaline + Sweet Molotov Shell.' },
    ingredients: [
      { id: 'tank', name: { ar: 'ساندوتش الدبابة', en: 'The Tank Burger' }, isCore: true },
      { id: 'fries', name: { ar: 'بطاطس الشظايا', en: 'Shrapnel Fries' }, isCore: true },
      { id: 'drink', name: { ar: 'أدرينالين تكتيكي', en: 'Tactical Adrenaline' }, isCore: true },
      { id: 'dessert', name: { ar: 'قذيفة المولوتوف', en: 'Molotov Shell' }, isCore: true }
    ],
    price: 540,
    category: Category.OFFERS,
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=800&auto=format&fit=crop',
    spicyLevel: 1,
    calories: 2200
  },
  {
    id: 'o2',
    name: { ar: 'حزمة: التسلل الهادئ', en: 'Bundle: Ghost Infiltration' },
    description: { ar: 'للمهمات السرية: ساندوتش الكوماندوز + أصابع الديناميت (مستبدلة ببطاطس) + وقود المحركات + قنبلة الكراميل.', en: 'For stealth missions: The Commando + Shrapnel Fries + Engine Fuel + Caramel Fission Bomb.' },
    ingredients: [
      { id: 'commando', name: { ar: 'ساندوتش الكوماندوز', en: 'The Commando' }, isCore: true },
      { id: 'fries', name: { ar: 'بطاطس الشظايا', en: 'Shrapnel Fries' }, isCore: true },
      { id: 'coffee', name: { ar: 'وقود المحركات', en: 'Engine Fuel' }, isCore: true },
      { id: 'dessert', name: { ar: 'قنبلة الكراميل', en: 'Caramel Bomb' }, isCore: true }
    ],
    price: 510,
    category: Category.OFFERS,
    image: 'https://images.unsplash.com/photo-1610614819513-58e34989848b?q=80&w=800&auto=format&fit=crop',
    spicyLevel: 0,
    calories: 1850
  },
  {
    id: 'o3',
    name: { ar: 'ضربة: عاصفة التحلية', en: 'Strike: Dessert Storm' },
    description: { ar: 'هجوم حار متبوع بسلام بارد: ساندوتش عاصفة الصحراء + بطاطس الشظايا + السلاح الكيميائي + راية الاستسلام.', en: 'Spicy attack followed by cold peace: Desert Storm Burger + Shrapnel Fries + Chemical Weapon + The White Flag Cake.' },
    ingredients: [
      { id: 'desert', name: { ar: 'ساندوتش عاصفة الصحراء', en: 'Desert Storm Burger' }, isCore: true },
      { id: 'fries', name: { ar: 'بطاطس الشظايا', en: 'Shrapnel Fries' }, isCore: true },
      { id: 'drink', name: { ar: 'السلاح الكيميائي', en: 'Chemical Weapon' }, isCore: true },
      { id: 'dessert', name: { ar: 'راية الاستسلام', en: 'The White Flag' }, isCore: true }
    ],
    price: 490,
    category: Category.OFFERS,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800&auto=format&fit=crop',
    spicyLevel: 3,
    calories: 2050
  }
];
