export interface Product {
    id: number;
    name: string;
    price: number;
    image: any;
  }

  export const products: Product[] = [
    {
      id: 1,
      name: "Chocolate Cookie",
      price: 3.5,
      image: require("../assets/images/product1.jpg"),
    },
    {
      id: 2,
      name: "Vanilla Cookie",
      price: 3.0,
      image: require("../assets/images/product2.webp"),
    },
  ];
  