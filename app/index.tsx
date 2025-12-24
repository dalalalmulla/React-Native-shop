import { products } from "@/data/product";
import { Image, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <Image
        style={styles.headerImg}
        source={require("../assets/images/Product1.jpg")}
      />
      <Text style={styles.title}>Cookies and Beyond</Text>
      <Text style={styles.description}>where cookies are made</Text>

      {/* Products */}
      <View style={styles.productRow}>
        {products.map((product) => (
          <View key={product.id} style={styles.productCard}>
            <Image source={product.image} style={styles.productImage} />
            <Text style={styles.productName}>{product.name}</Text>
            <Text style={styles.productPrice}>{product.price} KD</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  headerImg: {
    width: "100%",
    height: 180,
    borderRadius: 16,
    marginBottom: 16,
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
  productRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 16,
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
