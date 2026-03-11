import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, Modal } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { useState } from 'react';
import EjercicioItem from '@/components/EjercicioItem';


export default function RutinaDetalle() {

  const [exercise, setExercise] = useState<String[]>([]);

  const { id, name, description, day } = useLocalSearchParams();

  const [modalVisible, setModalVisible] = useState(false);

  const [newName, setNewName] = useState(name as String);
  const [newDay, setNewDay] = useState(day as String);
  const [newDescription, setNewDescription] = useState(description as String);


  // Buscamos los ejercicios según el ID que viene en la ruta


  return (
    <View style={styles.container}>


      {/*Boton para abrir la configuracion*/}
      <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.botonConfig}>
        <Text>⚙️</Text>
      </TouchableOpacity>
      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Editar Rutina</Text>

            <Text style={styles.label}>Nombre de la rutina:</Text>
            <TextInput
              style={styles.input}
              value={newName}
              onChangeText={setNewName}
              placeholder='Ej: Pecho y Triceps'
              placeholderTextColor="#666"
            />
            <Text style={styles.label}>Descripción:</Text>
            <TextInput
              style={[styles.input, { height: 80}]}
              value={newDescription}
              onChangeText={setNewDescription}
              multiline
              placeholder='Notas sobre esta rutina...'
              placeholderTextColor="#666"
            />
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <TouchableOpacity 
                style={[styles.botonCerrar, { backgroundColor: '#333' }]} 
                onPress={() => setModalVisible(false)}
              >
                <Text style={{ color: '#fff' }}>Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.botonCerrar, { backgroundColor: '#00ff88' }]} 
                onPress={() => {
                  // Aquí luego guardaremos en la DB. Por ahora solo cerramos.
                  setModalVisible(false);
                }}
              >
                <Text style={{ color: '#000', fontWeight: 'bold' }}>Guardar</Text>
              </TouchableOpacity>
            </View>
                      

          </View>
        </View>
      </Modal>

      {/* Header o barra superior*/}
      <Stack.Screen options={{title: name as string,
                              headerStyle: { backgroundColor: '#1e1e1e' },
                              headerTintColor: '#00ff88',
                            
      }}
      />

      <View style={styles.infoBar}>
        <View>
          <Text style={styles.header}>{name}</Text>
          <Text style={styles.dayText}>{day}</Text>
          <Text style={styles.descriptionText}>{description}</Text>
        </View>
      </View>
      
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 20, paddingTop: 60 },
  header: { fontSize: 24, fontWeight: 'bold', color: '#00ff88', marginBottom: 20, textTransform: 'capitalize' },
  exerciseCard: { 
    backgroundColor: '#1e1e1e', 
    padding: 20, 
    borderRadius: 12, 
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
    exerciseName: { color: '#fff', fontSize: 18, fontWeight: '500' },
    weightBadge: { backgroundColor: '#333', padding: 8, borderRadius: 8 },
    weightText: { color: '#00ff88', fontWeight: 'bold' },
    errorText: { color: '#666', textAlign: 'center', marginTop: 50 },
    modalContent: {
    width: '80%',
    backgroundColor: '#1e1e1e',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    elevation: 5,
  },
    modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#00ff88',
    marginBottom: 15,
  },
    botonCerrar: {
    marginTop: 20,
    backgroundColor: '#ff4444',
    padding: 10,
    borderRadius: 8,
  },
    botonConfig: {
    position: 'absolute', // Se despega del flujo normal
    bottom: 30,           // Distancia del borde inferior
    right: 30,            // Distancia del borde derecho
    backgroundColor: '#00ff88',
    width: 60,
    height: 60,
    borderRadius: 30,    // La mitad del ancho para que sea un círculo perfecto
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,        // Sombra en Android
    shadowColor: '#000', // Sombra en iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    zIndex: 10,          // Se asegura de estar por encima de la lista
  },
  infoBar: {
    padding: 15,
    backgroundColor: '#1e1e1e',
    borderBottomWidth: 1,
    borderBottomColor: '#333',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  descriptionText: {
    color: '#aaa',
    fontSize: 14,
    fontStyle: 'italic',
  },
  dayText: {
    color: '#00ff88',
    fontWeight: 'bold',
  },
  label: {
    color: '#aaa',
    alignSelf: 'flex-start',
    marginBottom: 5,
    fontSize: 14,
  },
  input: {
    width: '100%',
    backgroundColor: '#333',
    color: '#fff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },
});