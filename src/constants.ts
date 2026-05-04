import { Product, Collection } from './types';

export const HERO_IMAGE = "https://i.postimg.cc/MTNx8GKM/Aranyahero1.avif";

export const COLLECTIONS: Collection[] = [
  {
    id: 'signature',
    title: 'Aaranya House Specials',
    description: 'Exclusive blends and handcrafted artifacts for the home.',
    image: 'https://i.postimg.cc/NM5YVXYF/Aranya-Bodycare.avif',
    tag: 'Signature'
  },
  {
    id: 'rituals',
    title: 'Beauty & Grooming',
    description: 'Potent botanical formulations for radiant skin and hair.',
    image: 'https://i.postimg.cc/j5mKrjdW/Aranyabodycare3.avif',
    tag: 'Rituals'
  },
  {
    id: 'heritage',
    title: 'Heritage Textiles',
    description: 'Handwoven textiles carrying stories of ancient artisanship.',
    image: 'https://i.postimg.cc/sxWzfRvS/Aranyaproducts1.avif',
    tag: 'Heritage'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Botanical Mask',
    category: 'Heritage Rituals',
    price: 42.00,
    description: 'A meticulously styled, high-end botanical mask for deep skin restoration.',
    image: 'https://i.postimg.cc/SsJq59qs/Aranyabodycare1.avif',
    thumbnail: 'https://i.postimg.cc/SsJq59qs/Aranyabodycare1.avif',
    badge: 'New Arrival'
  },
  {
    id: 'ashwagandha',
    name: 'Ashwagandha Calm',
    category: 'Wellness Elixirs',
    price: 55.00,
    description: 'A luxurious healing formulation designed to soothe and restore inner balance.',
    image: 'https://i.postimg.cc/fLpZhbTJ/Aranyabodycare2.avif',
    thumbnail: 'https://i.postimg.cc/fLpZhbTJ/Aranyabodycare2.avif'
  }
];

export const RADIANCE_ELIXIR: Product = {
  id: 'radiance-elixir',
  name: 'Radiance Botanical Elixir',
  category: 'Botanicals',
  price: 145.00,
  description: 'Rooted in ancient Indian botanical wisdom, this potent elixir is a daily ritual for transformative luminosity.',
  image: 'https://i.postimg.cc/V6p1cNLg/Aranyaproducts.avif',
  thumbnail: 'https://i.postimg.cc/V6p1cNLg/Aranyaproducts.avif',
  ingredients: ['Organic', 'Homemade', 'Natural']
};

export const CART_ITEMS = [
  {
    id: 'kumkumadi',
    name: 'Kumkumadi Radiance Oil',
    spec: '30ml / Heritage Collection',
    price: 2450,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBpcDZLqWrZKSvpY5bq8knxHVTKJeg4T0zqlyfZCWpD1nn5wBk01rGhDHzsE31zO3vWAgDlV036P71dBg2dHASyurq5bgIrZfYzsSnw8sNMcOUHt2sO-ribS6Qsyc4wqSvwCkmbui7hxa915IErAx8gMn0avT0JxJSoPTfmrJRxepvx9BoKIh-vl91ljRqhjT6cPu7abNsTXozblH7iQe7sJgmIYDVYDd7YkB8WB8DqUrfMjEcrJrA4jke8K9H6rsiaBK4JHW_RFJs',
    quantity: 1
  },
  {
    id: 'sandalwood',
    name: 'Sandalwood Healing Crème',
    spec: '50g / Rituals Collection',
    price: 3200,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCRUbToRWyrrgLCbH5Nhu_v6zDzaQSbyW0LHpjDOjZOL1eJR4Q3hwVgn49WyJslniYcvKh5BYvsBj8q86EdPrtOkM2vsghlrMuaoseiMf3fgTu1rpRvGV7MIf5OVTRsN9aVs-WrXv-S14zaBzp9ABqYuvaYZgF7MOo-qPXWJmBWlSxIZsQY5-n79wpJ1fXmPFFgQuko0Whcbs8pg65sVWzQsP6GdM4PO4TDtfyzRZ520ZGWojVvwOql2dMqia92kuaVDSejgk8KWus',
    quantity: 2
  }
];
