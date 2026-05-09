import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from 'react-native';

export default function HomeScreen({  navigation, enquetes, theme }) {
  const styles = createStyles(theme);
  return (
    <View style={styles.container}>
      <FlatList
        data={enquetes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>

            <Text style={styles.cardTitle}>
              {item.titulo}
            </Text>

            {item.descricao ? (
              <Text style={styles.cardDesc}>
                {item.descricao}
              </Text>
            ) : null}

            <TouchableOpacity
              style={styles.voteButton}
              onPress={() =>
                navigation.navigate('Votacao', { enquete: item })
              }
            >
              <Text style={styles.voteText}>
                Votar
              </Text>
            </TouchableOpacity>

          </View>
        )}
      />

      {/* MENU */}
      <View style={styles.footerButtons}>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Comentarios')}
        >
          <Text style={styles.buttonText}>Comentários</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('NovaEnquete')}
        >
          <Text style={styles.buttonText}>Enquete</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Perfil')}
        >
          <Text style={styles.buttonText}>Perfil</Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

const createStyles = (theme) => StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingTop: 60,
    paddingHorizontal: 10,
  },

  title: {
    fontSize: 36,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: theme.colors.text,
  },

  card: {
    backgroundColor: theme.dark ? '#1E1E1E' : '#FFF',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
  },

  cardDesc: {
    marginTop: 5,
    color: theme.dark ? '#AAA' : '#555',
  },

  voteButton: {
    marginTop: 10,
    backgroundColor: '#2563EB',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },

  voteText: {
    color: '#FFF',
    fontWeight: 'bold',
  },

  footerButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingBottom: 20,
  },

  button: {
    backgroundColor: '#2563EB',
    paddingVertical: 10,
    borderRadius: 8,
    width: '24%',
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: 'bold',
  },

});