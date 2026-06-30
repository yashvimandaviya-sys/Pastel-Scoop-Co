import { Flavor, StoryStep, Ingredient, SeasonalSpecial } from './types';

// Let's import our generated high-quality images so they are referenced consistently
export const IMAGES = {
  heroScoop: '/src/assets/images/hero_cream_scoop_1781845591698.jpg',
  parlorInterior: '/src/assets/images/parlor_interior_1781845609700.jpg',
  bowlFlavors: '/src/assets/images/bowl_of_flavors_1781845622076.jpg',
  ingredientsShowcase: '/src/assets/images/ingredients_showcase_1781845635841.jpg',
};

export const FLAVORS: Flavor[] = [
  {
    id: 'tender-coconut',
    name: 'Tender Coconut',
    tagline: 'Pure, refreshing tropical bliss',
    description: 'Delectable soft chunks of real tender coconut flesh blended with fresh ivory cream. Simple, natural, and incredibly light.',
    color: 'bg-[#FFF8E8]',
    textColor: 'text-[#6D4C41]',
    emoji: '🥥',
    rating: 4.9,
    tags: ['Best Seller', '100% Vegan Blend Avail.']
  },
  {
    id: 'alphonso-mango',
    name: 'Alphonso Mango',
    tagline: 'The king of mangoes in a scoop',
    description: 'Rich, velvet pulp of naturally ripe Alphonso mangoes gathered straight from Ratnagiri orchards. Sweeter than sunshine.',
    color: 'bg-[#FFE8CC]',
    textColor: 'text-[#8C5B00]',
    emoji: '🥭',
    rating: 5.0,
    tags: ['Seasonal King', 'Real Fruit Rich']
  },
  {
    id: 'blueberry-cheesecake',
    name: 'Blueberry Cheesecake',
    tagline: 'Gourmet dessert meets creamy freeze',
    description: 'A luxurious swirl of wild blueberry compote folded into rich cream cheese ice cream, peppered with crumbly graham crust.',
    color: 'bg-[#EAF0F9]',
    textColor: 'text-[#1D3557]',
    emoji: '🫐',
    rating: 4.8,
    tags: ['Gourmet', 'Chef Spec.']
  },
  {
    id: 'rose-pistachio',
    name: 'Rose Pistachio',
    tagline: 'An elegant floral symphony',
    description: 'Delicately scented Persian rose water ice cream, studded with slow-roasted, crunchy dry-salted Iranian pistachios.',
    color: 'bg-[#FFDEE9]',
    textColor: 'text-[#9F2B68]',
    emoji: '🌹',
    rating: 4.9,
    tags: ['Signature', 'Royal Heritage']
  },
  {
    id: 'belgian-chocolate',
    name: 'Belgian Chocolate',
    tagline: 'Pure intense dark indulgence',
    description: 'Slow-melted standard 70% dark Belgian Cocoa, churned into a velveteen, high-density scoop that melts exquisitely slow.',
    color: 'bg-[#F2E8E1]',
    textColor: 'text-[#4A3B32]',
    emoji: '🍫',
    rating: 4.9,
    tags: ['Classic', 'Deep Rich']
  },
  {
    id: 'strawberry-cream',
    name: 'Strawberry Cream',
    tagline: 'Sweet field-fresh hand-picked bliss',
    description: 'Vibrant Mahabaleshwar strawberries hand-sliced and simmered under standard natural temperatures, tossed with cream.',
    color: 'bg-[#FFE9EC]',
    textColor: 'text-[#B23B50]',
    emoji: '🍓',
    rating: 4.7,
    tags: ['Natural Fruit', 'Fresh Harvest']
  },
  {
    id: 'salted-caramel',
    name: 'Salted Caramel',
    tagline: 'Copper kettle smoked finish',
    description: 'Deep cooked brown sugar butter sauce with a pinch of pure hand-harvested organic sea salt. The perfect sweet-salty friction.',
    color: 'bg-[#FFF0E0]',
    textColor: 'text-[#965E32]',
    emoji: '🍯',
    rating: 4.8,
    tags: ['Smoky Sweet', 'Crowd Favorite']
  },
  {
    id: 'lychee-delight',
    name: 'Lychee Delight',
    tagline: 'Juicy translucent garden gems',
    description: 'Fragrant and highly hydrating lychee fruit sections cold-folded to preserve the juicy, crisp bite of the fruit pulse.',
    color: 'bg-[#FFF2F5]',
    textColor: 'text-[#A04352]',
    emoji: '🍒',
    rating: 4.6,
    tags: ['Summer Light', 'Exotic']
  },
  {
    id: 'sitaphal-bliss',
    name: 'Sitaphal Bliss',
    tagline: 'Creamy custard apple goodness',
    description: 'Real de-seeded custard apple pulp gathered by hand, folded gently into sweet cream. Pure luxury in every single spoonful.',
    color: 'bg-[#EFF8F2]',
    textColor: 'text-[#2E5A36]',
    emoji: '🍃',
    rating: 4.9,
    tags: ['Exotic Special', 'Highly Creamy']
  },
  {
    id: 'paan-fusion',
    name: 'Paan Fusion',
    tagline: 'The ultimate royal mouth freshener',
    description: 'Cooling betel leaves crushed and cooked into sweet gulkand (rose petal jam), topped with cardamom, fennel seeds and coconut crunch.',
    color: 'bg-[#E3F4E5]',
    textColor: 'text-[#1E4D2B]',
    emoji: '🍃',
    rating: 4.7,
    tags: ['Unique Fusion', 'Nostalgic']
  }
];

export const STORY_STEPS: StoryStep[] = [
  {
    title: 'Selection of Fresh Tropical Fruits',
    description: 'Our hand-picked organic fruits are sorted with care, selecting only those fully ripened under normal sunshine.',
    visualState: 'fruit_drop',
    illustratedElements: [
      { emoji: '🍓', label: 'Mahabaleshwar Strawberry', style: 'top-10 left-10 md:top-20 md:left-20 scale-125' },
      { emoji: '🥭', label: 'Alphonso Mango', style: 'top-1/3 right-12 md:top-1/4 md:right-24 scale-150' },
      { emoji: '🥥', label: 'Tender Coconut', style: 'bottom-20 left-16 md:bottom-28 md:left-36 scale-110' },
      { emoji: '🍒', label: 'Sweet Lychee', style: 'bottom-12 right-20 md:bottom-20 md:right-40 scale-125' }
    ]
  },
  {
    title: 'Wholesome Pure Farm Milk Swirl',
    description: 'Cold cream and farm-fresh pure milk are swirled continuously in high-speed copper kettles to yield natural cream base.',
    visualState: 'milk_swirl',
    illustratedElements: [
      { emoji: '🥛', label: 'Pure Farm Milk', style: 'top-20 right-10 scale-125' },
      { emoji: '🌪️', label: 'Continuous Slow-Churning', style: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-150 animate-spin' },
      { emoji: '🍶', label: 'Thick Farm Cream', style: 'bottom-24 left-10 scale-110' }
    ]
  },
  {
    title: 'Farm-to-Scoop Micro Churn',
    description: 'The real fruit pulp and cooling cream base blend naturally. We avoid artificial coloring, stabilizers, or added essences.',
    visualState: 'cream_forming',
    illustratedElements: [
      { emoji: '🍯', label: 'Raw Honey Sweetener', style: 'top-16 left-20 scale-125' },
      { emoji: '🌸', label: 'Vanilla Orchid Seeds', style: 'top-24 right-20 scale-115' },
      { emoji: '🍨', label: 'Base Thickening Stage', style: 'bottom-20 left-1/3 scale-150' }
    ]
  },
  {
    title: 'Your Pastel Scoop Cup is Ready!',
    description: 'Cold-stamped, perfectly balanced, honest ice cream scoops ready to take you back to sweet childhood summer memories.',
    visualState: 'scoop_ready',
    illustratedElements: [
      { emoji: '🍨', label: 'Strawberry Velvet', style: 'top-12 left-12 scale-125 animate-bounce' },
      { emoji: '🥭', label: 'Mango Golden Scoop', style: 'top-1/2 right-12 scale-[1.7]' },
      { emoji: '🧁', label: 'Fresh Coconut Shavings', style: 'bottom-16 left-24 scale-110' },
      { emoji: '✨', label: 'Magic Garnish Spark', style: 'bottom-32 right-32 scale-150 animate-pulse' }
    ]
  }
];

export const INGREDIENTS: Ingredient[] = [
  { id: 'strawberry', name: 'Fresh Strawberries', emoji: '🍓', rating: 5, description: 'Directly sourced from high-altitude farms, incredibly sweet and tangy.', color: 'bg-[#FFE9EC]' },
  { id: 'mango', name: 'Alphonso Mango pulp', emoji: '🥭', rating: 5, description: 'Sun-ripened organic mangoes from the coastal slopes, rich and fiberless.', color: 'bg-[#FFE8CC]' },
  { id: 'coconut', name: 'Real Tender Coconut', emoji: '🥥', rating: 5, description: 'Refreshing water and tender meat hand-scooped for crisp tropical flavor.', color: 'bg-[#FFF8E8]' },
  { id: 'chocolate', name: 'Belgian Cocoa', emoji: '🍫', rating: 5, description: 'Authentic 70% cocoa solid dark butter chocolate blocks.', color: 'bg-[#F2E8E1]' },
  { id: 'milk', name: 'Fresh A2 Cow Milk', emoji: '🥛', rating: 5, description: 'Nutrient-rich micro-filtered local farmhouse milk, free from antibiotics.', color: 'bg-[#E3F2FD]' },
  { id: 'honey', name: 'Organic Forest Honey', emoji: '🍯', rating: 4.8, description: 'Pure flower syrup collected from forests, zero processed refined sugar.', color: 'bg-[#FFF3E0]' },
  { id: 'pistachio', name: 'Raw Iranian Pistachios', emoji: '🥜', rating: 5, description: 'Hand-cracked, sea-salted pistachio nuts offering supreme green crunch.', color: 'bg-[#E8F5E9]' },
  { id: 'vanilla', name: 'Madagascar Vanilla Pods', emoji: '🌱', rating: 5, description: 'The absolute finest aromatic bean orchids, scraped and infused.', color: 'bg-[#FFFBEA]' }
];

export const SEASONAL_SPECIALS: SeasonalSpecial[] = [
  {
    id: 'spec-1',
    name: 'Summer Mango Burst',
    season: 'High Summer Spec (April - July)',
    description: 'Chilled cream double-loaded with roasted almond slivers, organic honey, and thick ratnagiri alphonso jam cubes.',
    badge: 'Limited Churn',
    color: 'from-[#FFE0B2] to-[#FFCC80]',
    image: '🥭'
  },
  {
    id: 'spec-2',
    name: 'Berry Monsoon Swirl',
    season: 'Monsoon Magic (July - September)',
    description: 'A tangy mixture of wild mulberries, dark blackberries, raspberries and strawberries cooked into fresh high-fat natural cream.',
    badge: 'Seasonal Harvest',
    color: 'from-[#F8BBD0] to-[#F48FB1]',
    image: '🫐'
  },
  {
    id: 'spec-3',
    name: 'Winter Hazelnut Fudge',
    season: 'Cozy Winter Churn (October - January)',
    description: 'House-melted dark chocolate, folded with wood-fire roasted hazelnuts and authentic sweet birch sap caramel.',
    badge: 'Winter Comfort',
    color: 'from-[#D7CCC8] to-[#BCAAA4]',
    image: '🌰'
  },
  {
    id: 'spec-4',
    name: 'Festive Kesar Delight',
    season: 'Festive Autumn Splendor (October - November)',
    description: 'Kashmiri saffron threads slow-steeped in milk overnight, loaded with almond shavings, pistachios, and natural silver organic leaves.',
    badge: 'Royal Traditional',
    color: 'from-[#FFE082] to-[#FFD54F]',
    image: '✨'
  }
];

export const GALLERY_ITEMS = [
  {
    id: 1,
    title: 'The Farmhouse Harvest',
    category: 'Ingredients',
    image: '🍓',
    aspect: 'aspect-square',
    bgColor: 'bg-[#FFF0F2]',
    desc: 'Sweet strawberries harvested at dawn, prepped for deep churning.'
  },
  {
    id: 2,
    title: 'The Cozy Scoop Corner',
    category: 'Vibe',
    image: '🏪',
    aspect: 'aspect-video lg:col-span-2',
    bgColor: 'bg-[#EFF8F2]',
    desc: 'Soft pastel lighting details inside our brand new Flagship Scoop House.'
  },
  {
    id: 3,
    title: 'Our Signature Churning Kettles',
    category: 'Craftsmanship',
    image: '🌪️',
    aspect: 'aspect-square',
    bgColor: 'bg-[#FFF8E8]',
    desc: 'Slow mechanical copper rotating churners beating air bubble-free.'
  },
  {
    id: 4,
    title: 'Alphonso Velvet Scoop',
    category: 'Ice Cream',
    image: '🥭',
    aspect: 'aspect-square',
    bgColor: 'bg-[#FFF5E5]',
    desc: 'Freshly plated Mango scoop shining bright, 100% natural color.'
  },
  {
    id: 5,
    title: 'Bite-sized Waffle Making',
    category: 'Aesthetic',
    image: '🧇',
    aspect: 'aspect-video lg:col-span-2',
    bgColor: 'bg-[#FFF5F7]',
    desc: 'Handmade waffle cones baked slowly right before your eyes.'
  },
  {
    id: 6,
    title: 'Tender Coconut Shell Serving',
    category: 'Craft',
    image: '🥥',
    aspect: 'aspect-square',
    bgColor: 'bg-[#F3E8FF]',
    desc: 'Served uniquely in natural shells for zero waste green style.'
  }
];
