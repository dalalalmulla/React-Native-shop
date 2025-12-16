import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { products } from "../data/product";

export default function Index() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Cookies and beyond Shop</Text>

      <Text style={styles.description}>Where cookie maniacs gather</Text>

      <Image
        source={require("../assets/images/Cookies.webp")}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.productsContainer}>
        {products.map((product) => (
          <View key={product.id} style={styles.productCard}>
            <Image source={product.image} style={styles.productImage} />
            <Text style={styles.productName}>{product.name}</Text>
            <Text style={styles.productPrice}>{product.price} KD</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  title: {
    textAlign: "center",
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 8,
  },
  description: {
    textAlign: "center",
    fontSize: 16,
    opacity: 0.7,
    marginBottom: 16,
  },
  image: {
    width: 250,
    height: 180,
    alignSelf: "center",
    borderRadius: 16,
    marginBottom: 20,
  },
  productsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 16,
    marginBottom: 30,
  },
  productCard: {
    width: 140,
    backgroundColor: "#f5f5f5",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  productImage: {
    width: 100,
    height: 100,
    borderRadius: 10,
    marginBottom: 8,
  },
  productName: {
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },
  productPrice: {
    fontSize: 14,
    marginTop: 4,
    opacity: 0.8,
  },
});
