import { ImageSourcePropType } from "react-native";

interface Product {
    id: number;
    name: string;
    price: number;
    image: ImageSourcePropType;
  }

  export const products: Product[] = [
    {
      id: 1,
      name: "Chocolate Cookie",
      price: 3.5,
      image: require("../assets/images/Product2.jpg"),
    },
    {
      id: 2,
      name: "Vanilla Cookie",
      price: 3.0,
      image: require("../assets/images/Product3.jpg"),
    },

    {
      id: 3,
      name: "Sugar Cookie",
      price: 3.0,
      image: require("../assets/images/Product4.jpg"),
    },
  ];
 