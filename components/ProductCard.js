import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";

export default function ProductCard({ title, price, image, description }) {
  return (
    <View style={styles.card}>
      {/* IMAGE */}
      <Image source={{ uri: image }} style={styles.image} />

      {/* TITRE + PRIX */}
      <View style={styles.row}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.price}>{price} MAD</Text>
      </View>

      {/* DESCRIPTION */}
      <Text style={styles.description}>{description}</Text>

      {/* BOUTON */}
      <TouchableOpacity style={styles.btn}>
        <Text style={styles.btnText}>Acheter</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    margin: 15,
    borderRadius: 12,
    padding: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },

  image: {
    width: "100%",
    height: 150,
    borderRadius: 10,
    marginBottom: 10,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000",
  },

  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#e63946",
  },

  description: {
    marginVertical: 10,
    color: "#555",
  },

  btn: {
    backgroundColor: "#007bff",
    padding: 10,
    borderRadius: 8,
    alignSelf: "center",
    width: "60%",
  },

  btnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
});
