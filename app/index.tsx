import { Image, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cookies and beyond Shop</Text>
      <Text style={styles.description}>
        Where cookie maniacs gather
      </Text>

      <Image
        source={require("assets\images\Cookies.webp")}
        style={styles.image}
        resizeMode="cover"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",   
    padding: 24,
    gap: 12,
  },
  title: {
    textAlign: "center",
    fontSize: 28,
    fontWeight: "700",
  },
  description: {
    fontSize: 16,
    textAlign: "center",
    opacity: 0.8,
  },
  image: {
    width: 220,
    height: 220,
    borderRadius: 16,
  },
});
