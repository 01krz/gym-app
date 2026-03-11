import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import {useState} from 'react';
import { useRouter, Stack } from 'expo-router'; // Importamos el navegador
import EjercicioItem from '@/components/EjercicioItem';

export default function Home() {
  const router = useRouter();


  // Funcion para agregar nuevas rutinas.
  const pushRoutine = () => {
    const newRoutine: Rutine = {
      id: Date.now().toString(),
      name: `Nueva Rutina ${routines.length + 1}`,
      description: 'Sin descripción...',
      day: 'Sin asignar'
    };

    setRoutines([...routines, newRoutine]); // Spread operator para conservar las routinas y añadir la nueva.

  };

  const delRoutine = (id: string) => {
    setRoutines(routines.filter(r => r.id !== id));
  };

  return (
    <> 
      {/* 1. Configuramos la barra (ahora dentro del fragment) */}
      <Stack.Screen
        options={{
          title: 'Mis Rutinas', // Corregido: 'title'
          headerStyle: { backgroundColor: '#1e1e1e'},
          headerTintColor: '#00ff88',
          headerTitleStyle: { fontWeight: 'bold' }, // Corregido: 'Title'
        }}
      />

      {/* 2. El contenido de la pantalla */}
      <View style={styles.container}>
        <Text style={styles.title}>Rutinas 📋</Text>

        <TouchableOpacity style={styles.addButton} onPress={pushRoutine}>
          <Text style={styles.addButtonText}>+ Crear Nueva Rutina</Text>
        </TouchableOpacity>

        
        <FlatList
          data={routines}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={styles.card} 
              onPress={() => {
                router.push({
                  pathname: "/(tabs)/[id]", 
                  params: { id: item.id,
                            name: item.name,
                            description: item.description,
                            day: item.day
                   }
                })
              }}
            >
              <Text style={styles.cardText}>{item.name}</Text>
            </TouchableOpacity>  
          )}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 20, paddingTop: 60 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#fff', marginBottom: 20 },
  addButton: { backgroundColor: '#00ff88', padding: 15, borderRadius: 8, marginBottom: 20, alignItems: 'center'},
  addButtonText: {color: '#000', fontWeight: 'bold', fontSize: 16},
  card: { backgroundColor: '#1e1e1e', padding: 20, borderRadius: 10, marginBottom: 10 },
  cardText: { color: '#fff', fontSize: 18 }
});