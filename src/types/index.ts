export type Product = {
  id: string;
  name: string;
  article: string;
  price: number;
  category: string;
  material: string;
  image: string;
  gallery?: string[];
  sizes?: string[];
  cordDiameters?: string[];
  colors?: ProductColor[];
  collectionId?: string;
  description?: string;
  isHit?: boolean;
};

export type ProductColor = {
  name: string;
  value: string;
};

export type Collection = {
  id: string;
  title: string;
  image: string;
  description: string;
  slug: string;
};

export type CartItem = {
  variantKey: string;
  product: Product;
  quantity: number;
  size: string | null;
  color: ProductColor | null;
  cordDiameter: string | null;
};
