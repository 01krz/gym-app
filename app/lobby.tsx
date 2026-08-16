import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const exercises = [
  {
    id: "000",
    name: "militar press",
    specs: "deltoid, chest, triceps",
  },
  {
    id: "001",
    name: "declinade press",
    specs: "chest, triceps, deltoid",
  },
];

const handlePressRutine = (item) => {
  console.log("Rutina seleccionada: ", item.name);
};

const renderExercise = ({ item }) => (
  <Pressable
    style={({ pressed }) => [
      styles.card,
      pressed && styles.cardPressed, // efecto visual al presionar
    ]}
    onPress={() => handlePressRutine(item)}
  >
    <Text style={styles.cardText}>{item.name}</Text>
  </Pressable>
);

export default function lobbyScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* 1. Encabezado del lobby / header arriba */}
      <View style={styles.header}>
        <Text style={styles.title}> Mis Rutinas </Text>
      </View>

      {/*2. Parte con contenido de rutinas */}
      <View style={styles.content}>
        <FlatList
          data={exercises}
          renderItem={renderExercise}
          keyExtractor={(item) => item.id}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    width: "100%",
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: "#ffffff",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
    // Alinea el texto a la izquierda. Si quieres centrarlo, usa: alignItems: 'center'
    alignItems: "flex-start",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333333",
  },
  content: {
    flex: 1,
    padding: 20,
  },
  card: {
    backgroundColor: "#ffffff",
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 8,
    elevation: 2, // Sombra en Android
    shadowColor: "#000", // Sombra en iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardPressed: {
    opacity: 0.7, // Reduce opacidad cuando el usuario presiona el ítem
    backgroundColor: "#f0f0f0",
  },
  cardText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333333",
  },
});
