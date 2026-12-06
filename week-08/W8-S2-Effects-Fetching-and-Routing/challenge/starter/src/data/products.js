// Prices are in pence, to avoid floating-point surprises: 0.1 + 0.2 !== 0.3
export const products = [
  { id: "mug", name: "Step8Up mug", price: 899, image: "https://picsum.photos/seed/mug/300/200" },
  { id: "hoodie", name: "Hoodie", price: 3499, image: "https://picsum.photos/seed/hoodie/300/200" },
  { id: "stickers", name: "Sticker pack", price: 450, image: "https://picsum.photos/seed/stickers/300/200" },
  { id: "notebook", name: "Notebook", price: 699, image: "https://picsum.photos/seed/notebook/300/200" },
  { id: "bottle", name: "Water bottle", price: 1299, image: "https://picsum.photos/seed/bottle/300/200" },
  { id: "cap", name: "Cap", price: 1599, image: "https://picsum.photos/seed/cap/300/200" },
];

export const formatPrice = (pence) => `£${(pence / 100).toFixed(2)}`;
