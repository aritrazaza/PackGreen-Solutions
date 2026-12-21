import hero from "./assets/hero.webp";
import hero2 from "./assets/hero2.webp";
import hero3 from "./assets/hero3.webp";
import about from "./assets/about.webp";
import product1 from "./assets/product1.webp";
import product2 from "./assets/product2.webp";
import product3 from "./assets/product3.webp";
import product4 from "./assets/product4.webp";

export const LINKS = [
  { name: "Home", link: "/" },
  { name: "About", link: "/#about" },
  { name: "Services", link: "/#services" },
  { name: "Products", link: "/products" },
  { name: "Contact", link: "/#contact" },
];

export const HERO_CONTENT = {
  title: "Packaging that fits your business and the planet",
  subtitle: "Sustainable packaging supplies for small and medium businesses in Canada.",
  image: hero,
  image2: hero2,
  image3: hero3,
};

export const ABOUT_CONTENT = {
  title: "About PackGreen",
  subtitle:
    "PackGreen supplies practical packaging alternatives to single-use plastic. We help businesses choose biodegradable, recyclable, and lower-impact options that suit their products, with custom sizes, quantities, and designs available when you need them.",
  image: about,
};

export const WHY_CONTENT = {
  title: "Why sustainable packaging?",
  items: [
    {
      title: "Lower-impact materials",
      description: "Options made to reduce reliance on single-use plastic.",
    },
    {
      title: "Made for real use",
      description: "Packaging chosen for the product, the shipment, and the way you work.",
    },
    {
      title: "Reusable where possible",
      description: "Durable formats that can serve more than one trip when the use case allows.",
    },
    {
      title: "Custom fit",
      description: "Sizes and formats that help protect products without unnecessary material.",
    },
    {
      title: "Reliable supply",
      description: "Straightforward support from inquiry to delivery.",
    },
    {
      title: "A clearer choice",
      description: "Packaging that reflects the values your customers care about.",
    },
  ],
};

export const SERVICES_CONTENT = [
  {
    title: "Packaging built for your product",
    description:
      "We help you choose dimensions and formats that fit your product's size and weight, so it arrives protected without excess material.",
  },
  {
    title: "Responsive supply and delivery",
    description:
      "From first inquiry to delivery, we keep the process clear and practical so you can switch to better packaging with confidence.",
  },
  {
    title: "Custom branding",
    description:
      "Add your branding to sustainable materials for packaging that looks considered and feels consistent with your business.",
  },
];

export const PRODUCTS_CONTENT = [
  {
    title: "Compostable mailers",
    description:
      "Plant-based shipping mailers for lightweight parcels and everyday ecommerce orders.",
    image: product1,
    tag: "Compostable",
  },
  {
    title: "Recycled fiber boxes",
    description:
      "Corrugated boxes made with recycled fiber for shipping, storage, and retail packing.",
    image: product2,
    tag: "Recycled fiber",
  },
  {
    title: "Protective paper wrap",
    description:
      "Paper-based protective wrap for cushioning products without plastic bubble wrap.",
    image: product3,
    tag: "Paper-based",
  },
  {
    title: "Food containers",
    description:
      "Food packaging options designed for takeout and prepared foods, with plastic-free choices available.",
    image: product4,
    tag: "Food packaging",
  },
];
