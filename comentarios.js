import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform
} from 'react-native';

export default function Comentarios({ route }) {
  const [comentario, setComentario] = useState('');
  const [comentarios, setComentarios] = useState([
  ]);

  function adicionarComentario() {
    if (comentario.trim() === '') return;

    const novoComentario = {
      id: String(Date.now()),
      texto: comentario,
    };

    setComentarios([novoComentario, ...comentarios]);
    setComentario('');
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >

      <Text style={styles.titulo}>💬 Comentários</Text>

      <FlatList
        data={comentarios}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.texto}>{item.texto}</Text>
          </View>
        )}
      />

      <View style={styles.inputArea}>
        <TextInput
          value={comentario}
          onChangeText={setComentario}
          placeholder="Escreva um comentário..."
          style={styles.input}
        />

        <TouchableOpacity
          style={styles.botao}
          onPress={adicionarComentario}
        >
          <Text style={styles.botaoTexto}>Enviar</Text>
        </TouchableOpacity>
      </View>

    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    padding: 16,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  lista: {
    paddingBottom: 80,
  },
  card: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 2,
  },
  texto: {
    fontSize: 16,
  },
  inputArea: {
    position: 'absolute',
    bottom: 10,
    left: 16,
    right: 16,
    flexDirection: 'row',
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
    marginRight: 8,
  },
  botao: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderRadius: 8,
  },
  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold',
  },
});