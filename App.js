import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import ProductCard from "./components/ProductCard";

export default function App() {
  const products = [
    {
      id: "1",
      title: "Casque Bluetooth",
      price: 299,
      image: "https://picsum.photos/300",
      description: "Son immersif et autonomie longue.",
    },
    {
      id: "2",
      title: "PC Portable Gamer",
      price: 7999,
      image: "https://picsum.photos/301",
      description: "Performances exceptionnelles pour le gaming.",
    },
    {
      id: "3",
      title: "Montre Connectée",
      price: 499,
      image: "https://picsum.photos/302",
      description: "Suivi fitness et design moderne.",
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Produits Phares</Text>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductCard
            title={item.title}
            price={item.price}
            image={item.image}
            description={item.description}
          />
        )}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1f1f1",
    paddingTop: 40,
  },

  header: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },
});
