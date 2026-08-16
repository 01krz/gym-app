import { useState } from "react";
import { Button, FlatList, Modal, StyleSheet, Text, View } from "react-native";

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

export default function Index3() {
  const [modalVisible, setModalVisible] = useState(false);

  const renderExercise = ({ item }) => (
    <View style={styles.card}>
      <Text> {item.name} </Text>
    </View>
  );

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>This is the third Page</Text>
      <Button title="+" onPress={() => setModalVisible(true)} color="#841484" />
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalText}>
              This is the emergent windows, where you can find exercises
            </Text>
            <FlatList
              data={exercises}
              renderItem={renderExercise}
              keyExtractor={(item) => item.id}
            />
            <Button title="Cerrar" onPress={() => setModalVisible(false)} />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  modalBackground: { flex: 1, justifyContent: "center", alignItems: "center" },
  modalContainer: {
    width: 300,
    padding: 30,
    backgroundColor: "white",
    borderRadius: 10,
    alignItems: "center",
  },
  modalText: { marginBottom: 15, fontSize: 16 },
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
});
