import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';

export default function NovaEnquete({ theme, setEnquetes }) {

  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [opcoes, setOpcoes] = useState(['', '']);

  function atualizarOpcao(text, index) {
    const novas = [...opcoes];
    novas[index] = text;
    setOpcoes(novas);
  }

  function adicionarOpcao() {
    setOpcoes([...opcoes, '']);
  }

  function removerOpcao(index) {
    if (opcoes.length <= 2) return;
    setOpcoes(opcoes.filter((_, i) => i !== index));
  }

function publicar() {
  const opcoesValidas = opcoes.filter(op => op.trim() !== '');

  if (!titulo.trim()) {
    return Alert.alert('Erro', 'Informe o título da enquete');
  }

  if (opcoesValidas.length < 2) {
    return Alert.alert('Erro', 'Adicione pelo menos 2 opções');
  }

  const novaEnquete = {
    id: Date.now(),
    titulo,
    descricao,
    opcoes: opcoesValidas,
  };

  setEnquetes((prev) => [...prev, novaEnquete]);

  Alert.alert('Sucesso', 'Enquete publicada!');

  setTitulo('');
  setDescricao('');
  setOpcoes(['', '']);
}

  const styles = createStyles(theme);

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.title}>Nova Enquete</Text>

      <TextInput
        style={styles.input}
        placeholder="Título da pergunta"
        placeholderTextColor={theme.dark ? '#AAA' : '#999'}
        value={titulo}
        onChangeText={setTitulo}
      />

      <TextInput
        style={styles.input}
        placeholder="Descrição (opcional)"
        placeholderTextColor={theme.dark ? '#AAA' : '#999'}
        value={descricao}
        onChangeText={setDescricao}
      />

      <Text style={styles.subTitle}>
        Opções
      </Text>

      {opcoes.map((opcao, index) => (
        <View key={index} style={styles.optionRow}>

          <TextInput
            style={styles.optionInput}
            placeholder={`Opção ${index + 1}`}
            placeholderTextColor={theme.dark ? '#AAA' : '#999'}
            value={opcao}
            onChangeText={(text) => atualizarOpcao(text, index)}
          />

          <TouchableOpacity onPress={() => removerOpcao(index)}>
            <Text style={styles.remove}>X</Text>
          </TouchableOpacity>

        </View>
      ))}

      <TouchableOpacity onPress={adicionarOpcao}>
        <Text style={styles.addText}>+ Adicionar opção</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={publicar}>
        <Text style={styles.buttonText}>Publicar</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const createStyles = (theme) =>
  StyleSheet.create({

    container: {
      flex: 1,
      padding: 20,
      backgroundColor: theme.colors.background,
    },

    title: {
      fontSize: 26,
      fontWeight: 'bold',
      marginBottom: 20,
      color: theme.colors.text,
    },

    subTitle: {
      marginTop: 10,
      marginBottom: 10,
      fontSize: 16,
      fontWeight: 'bold',
      color: theme.colors.text,
    },

    input: {
      padding: 12,
      borderRadius: 10,
      marginBottom: 10,
      borderWidth: 1,
      borderColor: '#DDD',
      backgroundColor: theme.dark ? '#1E1E1E' : '#FFF',
      color: theme.colors.text,
    },

    optionRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },

    optionInput: {
      flex: 1,
      padding: 12,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: '#DDD',
      backgroundColor: theme.dark ? '#1E1E1E' : '#FFF',
      color: theme.colors.text,
      marginBottom: 10,
    },

    remove: {
      color: 'red',
      fontWeight: 'bold',
      marginLeft: 10,
      fontSize: 16,
    },

    addText: {
      color: '#2563EB',
      fontWeight: 'bold',
      textAlign: 'center',
      marginTop: 10,
    },

    button: {
      backgroundColor: '#2563EB',
      padding: 15,
      borderRadius: 10,
      marginTop: 20,
      alignItems: 'center',
    },

    buttonText: {
      color: '#FFF',
      fontWeight: 'bold',
    },

  });