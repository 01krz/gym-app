import React, { useState } from "react";
import { TextInput, View, TouchableOpacity, StyleSheet, Text} from 'react-native';

export default function EjercicioItem({nombre, pesoInicial}: { nombre: string, pesoInicial: string}){

    const [peso, setPeso] = useState(pesoInicial);
    const [editando, setEditando] = useState(false);

return (
        <View style={styles.container}>
            <Text style={styles.nombreText}>{nombre}</Text>

            {editando ? (
                <TextInput
                    style={styles.input}
                    value={peso}
                    onChangeText={setPeso}
                    keyboardType="numeric"
                    autoFocus={true}
                    onBlur={() => setEditando(false)}
                />
            ) : (
                <TouchableOpacity 
                    style={styles.badge} 
                    onPress={() => setEditando(true)}
                >
                    <Text style={styles.pesoText}>{peso} kg</Text>
                </TouchableOpacity>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
        backgroundColor: '#1e1e1e',
        borderRadius: 10,
        marginBottom: 10,
    },
    nombreText: {
        color: '#fff',
        fontSize: 16,
    },
    pesoText: {
        color: '#00ff88',
        fontWeight: 'bold',
    },
    input: {
        backgroundColor: '#333',
        color: '#00ff88',
        padding: 5,
        borderRadius: 5,
        width: 60,
        textAlign: 'center',
    },
    badge: {
        backgroundColor: '#333',
        padding: 8,
        borderRadius: 5,
    }
});