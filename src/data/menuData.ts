import {
  CategoryId,
  Dish,
  OrderRecord,
  UserProfile,
} from '../types/restaurant';

export const DELIVERY_FEE = 2000;
export const COUPON_CODE = 'ذوق10';
export const COUPON_RATE = 0.1;

const pexels = (id: string) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=900`;

export const HERO_INTERIOR_PHOTO = pexels('15297133');
export const OFFER_BANNER_PHOTO = pexels('33233599');

export interface CategoryMeta {
  id: CategoryId;
  label: string;
}

export const CATEGORIES: CategoryMeta[] = [
  { id: 'all', label: 'الكل' },
  { id: 'grills', label: 'مشاوي' },
  { id: 'burgers', label: 'برغر وساندويتش' },
  { id: 'mains', label: 'أطباق ومقبلات' },
  { id: 'pizza', label: 'بيتزا' },
  { id: 'salads', label: 'سلطات' },
  { id: 'desserts', label: 'حلويات' },
  { id: 'drinks', label: 'مشروبات' },
];

const SAVORY_EXTRAS = [
  { id: 'extra-cheese', label: 'جبن إضافي', price: 1500 },
  { id: 'spicy-sauce', label: 'صوص حار', price: 1000 },
  { id: 'crispy-fries', label: 'بطاطا مقلية بالكمون', price: 2000 },
];

const GRILL_EXTRAS = [
  { id: 'extra-cheese', label: 'جبن إضافي', price: 1500 },
  { id: 'spicy-sauce', label: 'صوص حار', price: 1000 },
  { id: 'tanoor-bread', label: 'خبز تنور حار إضافي', price: 1000 },
];

const SALAD_EXTRAS = [
  { id: 'extra-cheese', label: 'جبن إضافي', price: 1500 },
  { id: 'spicy-sauce', label: 'صوص حار', price: 1000 },
  { id: 'pomegranate-molasses', label: 'دبس رمان عراقي إضافي', price: 750 },
];

const DESSERT_EXTRAS = [
  { id: 'pistachio', label: 'فستق حلبي محمص إضافي', price: 1500 },
  { id: 'kaymak', label: 'قشطة عربية طازجة', price: 2000 },
  { id: 'chocolate-drizzle', label: 'صوص شوكولاتة بلجيكية', price: 1000 },
];

const DRINK_EXTRAS = [
  { id: 'fresh-mint', label: 'نعناع وليمون إضافي', price: 500 },
  { id: 'caramel-shot', label: 'نكهة فانيلا أو كراميل', price: 750 },
  { id: 'honey-sweet', label: 'تحلية بالعسل الطبيعي', price: 1000 },
];

export const DISHES: Dish[] = [
  // مشاوي (5)
  {
    id: 'kebab-grilled',
    name: 'كباب مشوي',
    description:
      'أسياخ لحم غنم عراقي مفروم باليد على الفحم مع السماق، يقدم مع خبز التنور الحار والطماطم المشوية.',
    category: 'grills',
    basePrice: 14000,
    imageUrl: pexels('6419732'),
    fallbackGradient: 'linear-gradient(145deg, #3a1f14 0%, #1d130e 60%, #0e0e0e 100%)',
    isPopular: true,
    prepMinutes: 24,
    calories: 860,
    sizes: [
      { id: 'single', label: 'نفر (شيشين)', priceDelta: 0 },
      { id: 'double', label: 'نفر ونصف (3 أشياش)', priceDelta: 6000 },
    ],
    extras: GRILL_EXTRAS,
  },
  {
    id: 'shish-tawook',
    name: 'شيش طاووق',
    description:
      'قطع صدر دجاج متبلة باللبن والزعفران والثوم، مشوية على جمر الفحم وتقدم مع صوص الثومية.',
    category: 'grills',
    basePrice: 11500,
    imageUrl: pexels('18877581'),
    fallbackGradient: 'linear-gradient(145deg, #3e2b12 0%, #20170d 60%, #0e0e0e 100%)',
    prepMinutes: 20,
    calories: 620,
    sizes: [
      { id: 'single', label: 'نفر عادي', priceDelta: 0 },
      { id: 'large', label: 'نفر كبير', priceDelta: 4500 },
    ],
    extras: GRILL_EXTRAS,
  },
  {
    id: 'mixed-grill-fries',
    name: 'مشاوي مشكلة مع بطاطا',
    description:
      'تشكيلة فاخرة من الكباب والتكة والشيش طاووق تقدم مع البطاطا المقلية المقرمشة والخبز الحار.',
    category: 'grills',
    basePrice: 24000,
    imageUrl: pexels('33233599'),
    fallbackGradient: 'linear-gradient(145deg, #422011 0%, #21140d 60%, #0e0e0e 100%)',
    isPopular: true,
    prepMinutes: 28,
    calories: 1320,
    sizes: [
      { id: 'two', label: 'تكفي لشخصين', priceDelta: 0 },
      { id: 'family', label: 'صينية عائلية (4 أشخاص)', priceDelta: 18000 },
    ],
    extras: GRILL_EXTRAS,
  },
  {
    id: 'grilled-steak',
    name: 'ستيك',
    description:
      'قطعة ريب آي مشوية على درجة الاستواء المطلوبة مع زبدة الأعشاب والفلفل الأسود والخضار المشوية.',
    category: 'grills',
    basePrice: 26000,
    imageUrl: pexels('299348'),
    fallbackGradient: 'linear-gradient(145deg, #351b12 0%, #1a110d 60%, #0e0e0e 100%)',
    isPopular: true,
    prepMinutes: 25,
    calories: 910,
    sizes: [
      { id: '250g', label: '250 غم', priceDelta: 0 },
      { id: '400g', label: '400 غم خاص', priceDelta: 9000 },
    ],
    extras: GRILL_EXTRAS,
  },
  {
    id: 'grilled-fish',
    name: 'سمك مشوي',
    description:
      'سمك طازج متبل بالليمون والثوم والبهارات العراقية، مشوي على نار هادئة مع صوص الطرطور ودبس الرمان.',
    category: 'grills',
    basePrice: 22000,
    imageUrl: pexels('37067927'),
    fallbackGradient: 'linear-gradient(145deg, #362413 0%, #1c150e 60%, #0e0e0e 100%)',
    prepMinutes: 32,
    calories: 840,
    sizes: [
      { id: 'medium', label: 'حجم وسط', priceDelta: 0 },
      { id: 'family', label: 'حجم عائلي', priceDelta: 11000 },
    ],
    extras: GRILL_EXTRAS,
  },

  // برغر وساندويتش (5)
  {
    id: 'burger-classic',
    name: 'برغر كلاسيك',
    description:
      'شريحة لحم بقري طازج مشوية مع جبن شيدر ذائب، خس مقرمش، طماطم وصوص كلاسيكي في خبز البريوش.',
    category: 'burgers',
    basePrice: 8500,
    imageUrl: pexels('3915906'),
    fallbackGradient: 'linear-gradient(145deg, #382112 0%, #1d140e 60%, #0e0e0e 100%)',
    prepMinutes: 15,
    calories: 650,
    sizes: [
      { id: 'single', label: 'عادي (شريحة)', priceDelta: 0 },
      { id: 'double', label: 'دبل (شريحتان)', priceDelta: 3000 },
    ],
    extras: SAVORY_EXTRAS,
  },
  {
    id: 'burger-thawq-special',
    name: 'برغر ذوق الخاص',
    description:
      'شريحتا لحم مشوي على الفحم مع جبن شيدر معتّق، بصل مكرمل، فطر مشوي وصوص ذوق المدخن.',
    category: 'burgers',
    basePrice: 10500,
    imageUrl: pexels('5175505'),
    fallbackGradient: 'linear-gradient(145deg, #2d2015 0%, #19130e 60%, #0e0e0e 100%)',
    isPopular: true,
    prepMinutes: 18,
    calories: 790,
    sizes: [
      { id: 'regular', label: 'وسط', priceDelta: 0 },
      { id: 'large', label: 'تريبل خاص', priceDelta: 4000 },
    ],
    extras: SAVORY_EXTRAS,
  },
  {
    id: 'shawarma-wrap',
    name: 'شاورما',
    description:
      'شرائح لحم متبلة بالبهارات الشرقية والسماق، ملفوفة في خبز الصاج المحمص مع صوص الطحينة والمخلل.',
    category: 'burgers',
    basePrice: 6500,
    imageUrl: pexels('6416559'),
    fallbackGradient: 'linear-gradient(145deg, #3a2314 0%, #1d140d 60%, #0e0e0e 100%)',
    isPopular: true,
    prepMinutes: 12,
    calories: 580,
    sizes: [
      { id: 'sandwich', label: 'صاج عادي', priceDelta: 0 },
      { id: 'arabic', label: 'وجبة عربي مقطعة', priceDelta: 3000 },
    ],
    extras: SAVORY_EXTRAS,
  },
  {
    id: 'falafel-plate',
    name: 'فلافل',
    description:
      'أقراص فلافل مقرمشة ذهبية محضرة بالحمص والأعشاب الطازجة مع الطحينة والعمبة العراقية والسلطة.',
    category: 'burgers',
    basePrice: 4500,
    imageUrl: pexels('6275189'),
    fallbackGradient: 'linear-gradient(145deg, #342613 0%, #1b150d 60%, #0e0e0e 100%)',
    prepMinutes: 10,
    calories: 440,
    sizes: [
      { id: 'sandwich', label: 'لفة صمون حار', priceDelta: 0 },
      { id: 'platter', label: 'صحن 8 قطع مع مقبلات', priceDelta: 2500 },
    ],
    extras: SAVORY_EXTRAS,
  },
  {
    id: 'club-sandwich',
    name: 'كلوب ساندويتش',
    description:
      'طبقات توست محمص بالدجاج المشوي، جبن شيدر، بيض، خس وطماطم مع بطاطا مقلية.',
    category: 'burgers',
    basePrice: 7500,
    imageUrl: pexels('28681955'),
    fallbackGradient: 'linear-gradient(145deg, #3a2915 0%, #1e160e 60%, #0e0e0e 100%)',
    prepMinutes: 14,
    calories: 610,
    sizes: [
      { id: 'classic', label: '4 قطع مع بطاطا', priceDelta: 0 },
      { id: 'double', label: 'وجبة كبيرة', priceDelta: 2500 },
    ],
    extras: SAVORY_EXTRAS,
  },

  // أطباق ومقبلات (5)
  {
    id: 'lamb-biryani',
    name: 'برياني لحم',
    description:
      'أرز بسمتي معطر بالزعفران والهيل والقرنفل مع قطع لحم غنم طرية، كشمش، لوز محمص وشعرية.',
    category: 'mains',
    basePrice: 15000,
    imageUrl: pexels('36934941'),
    fallbackGradient: 'linear-gradient(145deg, #422911 0%, #22160c 60%, #0e0e0e 100%)',
    isPopular: true,
    prepMinutes: 25,
    calories: 920,
    sizes: [
      { id: 'single', label: 'حصة فردية', priceDelta: 0 },
      { id: 'large', label: 'صحن مشاركة كبير', priceDelta: 8000 },
    ],
    extras: GRILL_EXTRAS,
  },
  {
    id: 'iraqi-dolma',
    name: 'دولمة',
    description:
      'دولمة عراقية تقليدية من ورق العنب والسلق والخضار المحشوة بالأرز واللحم المفروم ودبس الرمان.',
    category: 'mains',
    basePrice: 13500,
    imageUrl: pexels('34759479'),
    fallbackGradient: 'linear-gradient(145deg, #2b3116 0%, #181a0e 60%, #0e0e0e 100%)',
    isPopular: true,
    prepMinutes: 25,
    calories: 780,
    sizes: [
      { id: 'regular', label: 'جدر فردي', priceDelta: 0 },
      { id: 'family', label: 'جدر عائلي كبير', priceDelta: 10000 },
    ],
    extras: GRILL_EXTRAS,
  },
  {
    id: 'crispy-chicken',
    name: 'دجاج مقرمش',
    description:
      'قطع دجاج ذهبية مقرمشة بتتبيلة البهارات السرية تقدم مع صوص الثوم والكول سلو والبطاطا.',
    category: 'mains',
    basePrice: 9500,
    imageUrl: pexels('1860202'),
    fallbackGradient: 'linear-gradient(145deg, #3c2612 0%, #1e150d 60%, #0e0e0e 100%)',
    prepMinutes: 16,
    calories: 740,
    sizes: [
      { id: '3pcs', label: '3 قطع مع بطاطا', priceDelta: 0 },
      { id: '5pcs', label: '5 قطع عائلية', priceDelta: 4500 },
    ],
    extras: SAVORY_EXTRAS,
  },
  {
    id: 'hot-soup',
    name: 'شوربة',
    description:
      'شوربة عدس وكريمة دافئة محضرة بالبهارات الشرقية تقدم مع قطع الخبز المحمص والليمون.',
    category: 'mains',
    basePrice: 4000,
    imageUrl: pexels('21625359'),
    fallbackGradient: 'linear-gradient(145deg, #3f2812 0%, #20160d 60%, #0e0e0e 100%)',
    prepMinutes: 8,
    calories: 240,
    sizes: [
      { id: 'bowl', label: 'صحن فردي', priceDelta: 0 },
      { id: 'large', label: 'صحن كبير', priceDelta: 1500 },
    ],
    extras: GRILL_EXTRAS,
  },
  {
    id: 'french-fries',
    name: 'بطاطا مقلية',
    description:
      'بطاطا ذهبية مقرمشة متبلة بملح البحر والكمون وإكليل الجبل تقدم ساخنة مع الكاتشب والصوص الخاص.',
    category: 'mains',
    basePrice: 3500,
    imageUrl: pexels('39059532'),
    fallbackGradient: 'linear-gradient(145deg, #3d2c12 0%, #1f170c 60%, #0e0e0e 100%)',
    prepMinutes: 10,
    calories: 380,
    sizes: [
      { id: 'regular', label: 'حجم وسط', priceDelta: 0 },
      { id: 'large', label: 'حجم كبير', priceDelta: 1500 },
    ],
    extras: SAVORY_EXTRAS,
  },

  // بيتزا (1)
  {
    id: 'flatbread-pizza',
    name: 'بيتزا فلات بريد',
    description:
      'عجينة رقيقة مقرمشة مخبوزة بالحطب مع صلصة طماطم طازجة، موزاريلا، خضار مشوية وأوراق ريحان.',
    category: 'pizza',
    basePrice: 11000,
    imageUrl: pexels('4340677'),
    fallbackGradient: 'linear-gradient(145deg, #3e1913 0%, #1e110f 60%, #0e0e0e 100%)',
    isPopular: true,
    prepMinutes: 18,
    calories: 810,
    sizes: [
      { id: 'medium', label: 'وسط (10 إنش)', priceDelta: 0 },
      { id: 'large', label: 'عائلي (14 إنش)', priceDelta: 4000 },
    ],
    extras: SAVORY_EXTRAS,
  },

  // سلطات (2)
  {
    id: 'fattoush-salad',
    name: 'فتوش',
    description:
      'خضار موسمية طازجة مع خبز محمص بالسماق العراقي ودبس الرمان وزيت الزيتون البكر.',
    category: 'salads',
    basePrice: 5500,
    imageUrl: pexels('5191825'),
    fallbackGradient: 'linear-gradient(145deg, #192f1e 0%, #111b13 60%, #0e0e0e 100%)',
    prepMinutes: 10,
    calories: 240,
    sizes: [
      { id: 'regular', label: 'صحن فردي', priceDelta: 0 },
      { id: 'large', label: 'صحن مشاركة كبير', priceDelta: 2500 },
    ],
    extras: SALAD_EXTRAS,
  },
  {
    id: 'tabbouleh-salad',
    name: 'تبولة',
    description:
      'بقدونس مفروم باليد مع النعناع والطماطم والبرغل الناعم وعصير الليمون الطازج.',
    category: 'salads',
    basePrice: 5000,
    imageUrl: pexels('38706540'),
    fallbackGradient: 'linear-gradient(145deg, #173020 0%, #101b14 60%, #0e0e0e 100%)',
    prepMinutes: 10,
    calories: 210,
    sizes: [
      { id: 'regular', label: 'صحن فردي', priceDelta: 0 },
      { id: 'large', label: 'صحن عائلي', priceDelta: 2500 },
    ],
    extras: SALAD_EXTRAS,
  },

  // حلويات (5)
  {
    id: 'baklava-dessert',
    name: 'بقلاوة',
    description:
      'رقائق بقلاوة هشة محضرة بالسمن العربي الحر ومحشوة بأجود أنواع الفستق الحلبي المحمص.',
    category: 'desserts',
    basePrice: 7500,
    imageUrl: pexels('8696281'),
    fallbackGradient: 'linear-gradient(145deg, #3b2a11 0%, #1e170d 60%, #0e0e0e 100%)',
    isPopular: true,
    prepMinutes: 8,
    calories: 480,
    sizes: [
      { id: 'box4', label: '4 قطع فاخرة', priceDelta: 0 },
      { id: 'box8', label: '8 قطع ضيافة', priceDelta: 6500 },
    ],
    extras: DESSERT_EXTRAS,
  },
  {
    id: 'kunafa-cheese',
    name: 'كنافة',
    description:
      'خيوط كنافة ذهبية مقرمشة محشوة بالجبن العكاوي الذائب مع قطر الزهر والفستق الحلبي.',
    category: 'desserts',
    basePrice: 6500,
    imageUrl: pexels('31484420'),
    fallbackGradient: 'linear-gradient(145deg, #42270f 0%, #21160c 60%, #0e0e0e 100%)',
    isPopular: true,
    prepMinutes: 15,
    calories: 520,
    sizes: [
      { id: 'individual', label: 'قطعة فردية', priceDelta: 0 },
      { id: 'tray', label: 'طبق مشاركة لشخصين', priceDelta: 5500 },
    ],
    extras: DESSERT_EXTRAS,
  },
  {
    id: 'chocolate-cake',
    name: 'كيك شوكولاتة',
    description:
      'طبقات كيك إسفنجي غني بالكاكاو الداكن مغطى بغاناش الشوكولاتة البلجيكية الساخنة.',
    category: 'desserts',
    basePrice: 6000,
    imageUrl: pexels('8813992'),
    fallbackGradient: 'linear-gradient(145deg, #2d1b15 0%, #17100e 60%, #0e0e0e 100%)',
    prepMinutes: 8,
    calories: 490,
    sizes: [
      { id: 'slice', label: 'قطعة واحدة', priceDelta: 0 },
      { id: 'double', label: 'قطعتان', priceDelta: 5000 },
    ],
    extras: DESSERT_EXTRAS,
  },
  {
    id: 'ice-cream',
    name: 'آيس كريم',
    description:
      'كرات مثلجات كريمية فاخرة بنكهات الفانيلا والشوكولاتة والفستق مع بسكويت مقرمش.',
    category: 'desserts',
    basePrice: 4500,
    imageUrl: pexels('8345550'),
    fallbackGradient: 'linear-gradient(145deg, #2f241c 0%, #181310 60%, #0e0e0e 100%)',
    prepMinutes: 5,
    calories: 320,
    sizes: [
      { id: 'two', label: 'كرتان', priceDelta: 0 },
      { id: 'three', label: '3 كرات', priceDelta: 1500 },
    ],
    extras: DESSERT_EXTRAS,
  },
  {
    id: 'pancakes',
    name: 'بان كيك',
    description:
      'قطع بان كيك هشة دافئة تقدم مع شراب القيقب، الفواكه الطازجة ولمسة كريمة مخفوقة.',
    category: 'desserts',
    basePrice: 5500,
    imageUrl: pexels('19837090'),
    fallbackGradient: 'linear-gradient(145deg, #3c2814 0%, #1e160d 60%, #0e0e0e 100%)',
    prepMinutes: 12,
    calories: 440,
    sizes: [
      { id: '3pcs', label: '3 قطع', priceDelta: 0 },
      { id: '5pcs', label: '5 قطع', priceDelta: 2500 },
    ],
    extras: DESSERT_EXTRAS,
  },

  // مشروبات (5)
  {
    id: 'mint-lemonade',
    name: 'ليموناضة نعناع',
    description:
      'عصير ليمون طازج مخفوق مع أوراق النعناع البري والثلج المهروس لمذاق منعش.',
    category: 'drinks',
    basePrice: 3500,
    imageUrl: pexels('5946758'),
    fallbackGradient: 'linear-gradient(145deg, #223018 0%, #131a10 60%, #0e0e0e 100%)',
    isPopular: true,
    prepMinutes: 5,
    calories: 110,
    sizes: [
      { id: 'regular', label: 'كوب عادي', priceDelta: 0 },
      { id: 'large', label: 'كوب كبير', priceDelta: 1000 },
    ],
    extras: DRINK_EXTRAS,
  },
  {
    id: 'orange-juice',
    name: 'عصير برتقال',
    description:
      'عصير برتقال طبيعي 100% معصور طازجاً عند الطلب دون أي إضافات أو سكر.',
    category: 'drinks',
    basePrice: 4000,
    imageUrl: pexels('6241589'),
    fallbackGradient: 'linear-gradient(145deg, #422911 0%, #20160c 60%, #0e0e0e 100%)',
    prepMinutes: 5,
    calories: 130,
    sizes: [
      { id: 'regular', label: 'كوب عادي', priceDelta: 0 },
      { id: 'large', label: 'كوب كبير', priceDelta: 1500 },
    ],
    extras: DRINK_EXTRAS,
  },
  {
    id: 'cafe-latte',
    name: 'لاتيه',
    description:
      'إسبريسو محمص بعناية ممزوج مع حليب مبخر كريمي ورغوة ناعمة متوازنة.',
    category: 'drinks',
    basePrice: 4500,
    imageUrl: pexels('5636003'),
    fallbackGradient: 'linear-gradient(145deg, #332215 0%, #1a130e 60%, #0e0e0e 100%)',
    prepMinutes: 6,
    calories: 150,
    sizes: [
      { id: 'hot', label: 'ساخن', priceDelta: 0 },
      { id: 'iced', label: 'مثلج كبير', priceDelta: 1000 },
    ],
    extras: DRINK_EXTRAS,
  },
  {
    id: 'iraqi-tea',
    name: 'شاي',
    description:
      'استكان شاي عراقي مهيل مخدر على الفحم، يقدم ساخناً بأصالة الضيافة البغدادية.',
    category: 'drinks',
    basePrice: 2000,
    imageUrl: pexels('34553789'),
    fallbackGradient: 'linear-gradient(145deg, #3c1c11 0%, #1e110c 60%, #0e0e0e 100%)',
    prepMinutes: 4,
    calories: 35,
    sizes: [
      { id: 'glass', label: 'استكان عراقي', priceDelta: 0 },
      { id: 'pot', label: 'قوري صغير (3 أكواب)', priceDelta: 3000 },
    ],
    extras: DRINK_EXTRAS,
  },
  {
    id: 'hot-chocolate',
    name: 'هوت شوكليت',
    description:
      'مشروب شوكولاتة بلجيكية ساخنة كريمية مع طبقة رغوة غنية ورشة كاكاو فاخر.',
    category: 'drinks',
    basePrice: 4500,
    imageUrl: pexels('9730380'),
    fallbackGradient: 'linear-gradient(145deg, #2e1c14 0%, #17110d 60%, #0e0e0e 100%)',
    prepMinutes: 6,
    calories: 230,
    sizes: [
      { id: 'regular', label: 'كوب عادي', priceDelta: 0 },
      { id: 'large', label: 'كوب كبير', priceDelta: 1250 },
    ],
    extras: DRINK_EXTRAS,
  },
];

export const DEFAULT_PROFILE: UserProfile = {
  name: 'علي الحسيني',
  phone: '0770 412 8890',
  address: 'بغداد، المنصور — شارع الأميرات، محلة 609',
};

export const INITIAL_PAST_ORDERS: OrderRecord[] = [
  {
    id: 'THQ-2041',
    dateLabel: 'قبل 3 أيام · 8:15 م',
    itemsSummary: 'كباب مشوي × 1، ليموناضة نعناع × 2',
    itemCount: 3,
    subtotal: 21000,
    discount: 2100,
    deliveryFee: 2000,
    total: 20900,
    status: 'تم التوصيل',
    customerName: 'علي الحسيني',
    phone: '0770 412 8890',
    address: 'بغداد، المنصور — شارع الأميرات',
    items: [
      {
        dishId: 'kebab-grilled',
        name: 'كباب مشوي',
        sizeLabel: 'نفر (شيشين)',
        qty: 1,
        lineTotal: 14000,
      },
      {
        dishId: 'mint-lemonade',
        name: 'ليموناضة نعناع',
        sizeLabel: 'كوب عادي',
        qty: 2,
        lineTotal: 7000,
      },
    ],
  },
  {
    id: 'THQ-1988',
    dateLabel: 'الأسبوع الماضي · 1:40 م',
    itemsSummary: 'برغر ذوق الخاص × 2، بقلاوة × 1',
    itemCount: 3,
    subtotal: 28500,
    discount: 0,
    deliveryFee: 2000,
    total: 30500,
    status: 'تم التوصيل',
    customerName: 'علي الحسيني',
    phone: '0770 412 8890',
    address: 'بغداد، المنصور — شارع الأميرات',
    items: [
      {
        dishId: 'burger-thawq-special',
        name: 'برغر ذوق الخاص',
        sizeLabel: 'وسط',
        qty: 2,
        lineTotal: 21000,
      },
      {
        dishId: 'baklava-dessert',
        name: 'بقلاوة',
        sizeLabel: '4 قطع فاخرة',
        qty: 1,
        lineTotal: 7500,
      },
    ],
  },
];
