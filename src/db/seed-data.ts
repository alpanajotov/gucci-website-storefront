/** The starting catalog, used only by the seed script. Prices are in whole euros. */

type SeedProduct = {
  id: string;
  name: string;
  price: number;
  image: { src: string; alt: string };
  description: string;
  details: string[];
  sizes?: string[];
};

const photo = (id: string, alt: string) => ({ src: `https://images.unsplash.com/photo-${id}?w=2400&q=80`, alt });

const shoeSizes = ["36", "37", "38", "39", "40", "41"];

export const newArrivals: SeedProduct[] = [
  { id: "top-handle-satchel", name: "Top handle satchel", price: 890, image: photo("1691480150204-66dd1eb77391", "Brown leather satchel with two handles"), description: "A structured satchel with two rolled handles and a front pocket.", details: ["Smooth leather", "Top handles and detachable strap", "Front buckle pocket"] },
  { id: "zip-ankle-boot", name: "Zip ankle boot", price: 520, image: photo("1605732440685-d0654d81aa30", "Black leather ankle boot with a side zip"), description: "A clean ankle boot with a long side zip and a low heel.", details: ["Leather upper", "Side zip", "Low block heel"], sizes: shoeSizes },
  { id: "buckle-satchel", name: "Buckle satchel", price: 760, image: photo("1605733513597-a8f8341084e6", "Grey leather satchel with two buckles"), description: "A compact grained satchel closed with two buckled straps.", details: ["Grained leather", "Two buckle fastenings", "Top handle"] },
  { id: "suede-ankle-boot", name: "Suede ankle boot", price: 480, image: photo("1605733160314-4fc7dac4bb16", "Pair of tan suede ankle boots"), description: "A soft suede boot with button detailing at the side.", details: ["Suede upper", "Side zip and buttons", "Rubber sole"], sizes: shoeSizes },
];

export const bags: SeedProduct[] = [
  { id: "tall-tote", name: "Tall leather tote", price: 640, image: photo("1624687943971-e86af76d57de", "Tan leather tote with long handles"), description: "A tall, unlined tote with long handles that sit on the shoulder.", details: ["Waxed leather", "Long shoulder handles", "One open compartment"] },
  { id: "flap-bag", name: "Structured flap bag", price: 720, image: photo("1640901555383-7335ec5a6476", "Yellow structured handbag with a top handle"), description: "A boxy flap bag that holds its shape, carried by the top handle.", details: ["Grained leather", "Flap with metal clasp", "Detachable strap"] },
  { id: "bowling-bag", name: "Small bowling bag", price: 690, image: photo("1705909237050-7a7625b47fac", "Black leather bowling bag on a yellow backdrop"), description: "A small rounded bag with two handles and buckled side straps.", details: ["Grained leather", "Zip closure", "Two top handles"] },
  { id: "field-satchel", name: "Field satchel", price: 810, image: photo("1473188588951-666fce8e7c68", "Worn brown leather satchel on stone"), description: "A roomy satchel in leather that marks and darkens with use.", details: ["Full-grain leather", "Flap with two buckles", "Adjustable shoulder strap"] },
];
