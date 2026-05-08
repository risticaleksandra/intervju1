//to do add constants for categories

type Category =
  | "men's clothing"
  | "jewelery"
  | "electronics"
  | "women's clothing";

type Product = {
  id: string;
  category: Category;
  description: string;
  image: string;
  price: number;
  title: string;
};

export type { Category, Product };
