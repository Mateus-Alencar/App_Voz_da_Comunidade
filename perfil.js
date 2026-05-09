import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Switch,
} from 'react-native';

export default function PerfilScreen({ theme, setDarkMode }) {

  const [nome, setNome] = useState('Usuário');
  const [editando, setEditando] = useState(false);

  const styles = createStyles(theme);

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Perfil
      </Text>

      {/* Nome */}
      {editando ? (
        <TextInput
          style={styles.input}
          value={nome}
          onChangeText={setNome}
        />
      ) : (
        <Text style={styles.nome}>
          {nome}
        </Text>
      )}

      <TouchableOpacity
        onPress={() => setEditando(!editando)}
        style={styles.button}
      >
        <Text style={styles.buttonText}>
          {editando ? 'Salvar Nome' : 'Editar Nome'}
        </Text>
      </TouchableOpacity>

      {/* Tema */}
      <View style={styles.themeBox}>

        <Text style={styles.text}>
          Tema Escuro
        </Text>

        <Switch
          value={theme.dark}
          onValueChange={() =>
            setDarkMode(!theme.dark)
          }
        />

      </View>

    </View>
  );
}

const createStyles = (theme) =>
  StyleSheet.create({

    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
      padding: 20,
    },

    title: {
      fontSize: 28,
      fontWeight: 'bold',
      color: theme.colors.text,
      marginBottom: 20,
    },

    nome: {
      fontSize: 22,
      color: theme.colors.text,
      marginBottom: 10,
    },

    input: {
      borderWidth: 1,
      borderColor: '#CCC',
      padding: 10,
      borderRadius: 8,
      marginBottom: 10,
      backgroundColor: '#FFF',
    },

    button: {
      backgroundColor: '#2563EB',
      padding: 12,
      borderRadius: 10,
      marginBottom: 20,
      alignItems: 'center',
    },

    buttonText: {
      color: '#FFF',
      fontWeight: 'bold',
    },

    themeBox: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 15,
      backgroundColor: theme.dark ? '#1E1E1E' : '#FFF',
      borderRadius: 10,
    },

    text: {
      color: theme.colors.text,
    },

  });