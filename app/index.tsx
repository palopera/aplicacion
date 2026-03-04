import React, { useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

// Separador visual
function Divider() {
  return <View style={styles.divisor} />;
}

// Título de sección
function Seccion({ icono, titulo }) {
  return (
    <View style={styles.seccionHeader}>
      <Text style={styles.seccionIcono}>{icono}</Text>
      <Text style={styles.seccionTitulo}>{titulo}</Text>
    </View>
  );
}

// Badge / Chip
function Badge({ texto }) {
  return (
    <View style={styles.badge}>
      <Text style={styles.badgeText}>{texto}</Text>
    </View>
  );
}

// Botón reutilizable
function Boton({ texto, onPress }) {
  return (
    <Pressable style={styles.boton} onPress={onPress}>
      <Text style={styles.botonTexto}>{texto}</Text>
    </Pressable>
  );
}

// Campo de formulario
function Campo({ label, placeholder, teclado = "default" }) {
  return (
    <View style={styles.campo}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        placeholder={placeholder}
        keyboardType={teclado}
        placeholderTextColor="#8a8a8a"
        style={styles.input}
      />
    </View>
  );
}

// Tarjeta informativa
function Tarjeta({ icono, titulo, descripcion }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardIcon}>{icono}</Text>
      <View style={{ flex: 1 }}>
        <Text style={styles.cardTitle}>{titulo}</Text>
        <Text style={styles.cardText}>{descripcion}</Text>
      </View>
    </View>
  );
}

export default function App() {
  const [estado, setEstado] = useState("Explorador Activo 🧭");
  const [mostrarSeccion, setMostrarSeccion] = useState(null);

  const cambiarEstado = () => {
    setEstado((prev) =>
      prev === "Explorador Activo 🧭"
        ? "En expedición 🦓"
        : "Explorador Activo 🧭"
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Image
          source={require("../assets/images/leon-arte_1920x1080_xtrafondos.com.jpg")}
          style={styles.foto}
        />

        <View style={styles.headerInfo}>
          <Text style={styles.nombre}>Safari Explorer</Text>
          <Text style={styles.subtitulo}>Guía de Vida Salvaje</Text>

          <View style={styles.estadoRow}>
            <Text style={styles.estadoLabel}>Estado:</Text>
            <Text style={styles.estado}>{estado}</Text>
          </View>

          <Boton texto="Cambiar estado" onPress={cambiarEstado} />

          <View style={styles.safariBotones}>
            <Boton
              texto="🐾 Animales"
              onPress={() => setMostrarSeccion("animales")}
            />
            <Boton
              texto="🌿 Tipo de Fauna"
              onPress={() => setMostrarSeccion("fauna")}
            />
          </View>
        </View>
      </View>

      <Divider />

      {/* SECCIÓN DINÁMICA */}
      {mostrarSeccion === "animales" && (
        <>
          <Seccion icono="🦁" titulo="Animales del Safari" />
          <Tarjeta
            icono="🦁"
            titulo="León"
            descripcion="El rey de la sabana africana."
          />
          <Tarjeta
            icono="🦒"
            titulo="Jirafa"
            descripcion="El animal más alto del mundo."
          />
          <Tarjeta
            icono="🦓"
            titulo="Cebra"
            descripcion="Famosa por sus rayas blancas y negras."
          />
          <Divider />
        </>
      )}

      {mostrarSeccion === "fauna" && (
        <>
          <Seccion icono="🌿" titulo="Tipos de Fauna" />
          <Tarjeta
            icono="🌍"
            titulo="Fauna terrestre"
            descripcion="Animales que viven en tierra firme."
          />
          <Tarjeta
            icono="💧"
            titulo="Fauna acuática"
            descripcion="Animales que viven en ríos y lagos."
          />
          <Tarjeta
            icono="🌳"
            titulo="Fauna selvática"
            descripcion="Especies que habitan en la selva."
          />
          <Divider />
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 18,
    backgroundColor: "#ede0c8", // arena
  },

  header: {
    backgroundColor: "#6b8e23", // verde selva
    borderRadius: 16,
    padding: 14,
    flexDirection: "row",
    gap: 12,
    elevation: 4,
  },

  foto: {
    width: 90,
    height: 90,
    borderRadius: 45,
  },

  headerInfo: {
    flex: 1,
    justifyContent: "center",
  },

  nombre: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
  },

  subtitulo: {
    color: "#f5f5dc",
    marginBottom: 6,
  },

  estadoRow: {
    flexDirection: "row",
    gap: 6,
    alignItems: "center",
    marginBottom: 10,
  },

  estadoLabel: {
    fontWeight: "bold",
    color: "white",
  },

  estado: {
    color: "#f5f5dc",
  },

  boton: {
    backgroundColor: "#8b5a2b", // madera
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 6,
  },

  botonTexto: {
    color: "white",
    fontWeight: "bold",
  },

  safariBotones: {
    marginTop: 8,
    gap: 6,
  },

  divisor: {
    height: 1,
    backgroundColor: "#c2b280",
    marginVertical: 16,
  },

  seccionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },

  seccionIcono: {
    fontSize: 18,
  },

  seccionTitulo: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#5a3e1b",
  },

  card: {
    flexDirection: "row",
    gap: 12,
    backgroundColor: "#f5f5dc",
    padding: 14,
    borderRadius: 16,
    marginBottom: 10,
    elevation: 3,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#d2b48c",
  },

  cardIcon: {
    fontSize: 22,
  },

  cardTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#5a3e1b",
  },

  cardText: {
    color: "#6b4f2a",
    marginTop: 2,
  },

  campo: {
    marginBottom: 12,
  },

  label: {
    marginBottom: 6,
    fontWeight: "600",
    color: "#5a3e1b",
  },

  input: {
    backgroundColor: "#fff8dc",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    elevation: 2,
  },
});