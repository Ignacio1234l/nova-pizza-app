import React from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';

const PIZZAS = [
  { id: '1', nombre: 'Margarita', descripcion: 'Tomate, mozzarella, albahaca fresca', precio: 7990 },
  { id: '2', nombre: 'Pepperoni', descripcion: 'Mozzarella, pepperoni ahumado', precio: 8990 },
  { id: '3', nombre: '4 Quesos', descripcion: 'Mozzarella, gorgonzola, parmesano, provolone', precio: 9490 },
  { id: '4', nombre: 'Nova Especial', descripcion: 'Receta de la casa con ingredientes premium', precio: 9990 },
];

export default function App() {
  const handleWhatsApp = () => {
    // Por ahora solo mostramos un mensaje en la consola de desarrollo
    console.log('Aquí iría el link a WhatsApp con el pedido 😉');
  };

  const renderPizza = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.pizzaName}>{item.nombre}</Text>
      <Text style={styles.pizzaDescription}>{item.descripcion}</Text>
      <Text style={styles.pizzaPrice}>${item.precio}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <Text style={styles.title}>Nova Pizza</Text>
      <Text style={styles.subtitle}>Pizzas artesanales listas para el bajón</Text>

      {/* LISTA DE PIZZAS */}
      <FlatList
        data={PIZZAS}
        keyExtractor={(item) => item.id}
        renderItem={renderPizza}
        contentContainerStyle={styles.listContent}
      />

      {/* BOTÓN WHATSAPP (FAKE POR AHORA) */}
      <TouchableOpacity style={styles.button} onPress={handleWhatsApp}>
        <Text style={styles.buttonText}>Hacer pedido por WhatsApp</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffffff',
    paddingTop: 60,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000000ff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#000000ff',
    marginBottom: 16,
  },
  listContent: {
    paddingBottom: 16,
  },
  card: {
    backgroundColor: '#727272ff',
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
  },
  pizzaName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000ff',
    marginBottom: 4,
  },
  pizzaDescription: {
    fontSize: 14,
    color: '#000000ff',
    marginBottom: 6,
  },
  pizzaPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffb347',
  },
  button: {
    backgroundColor: '#25d366',
    paddingVertical: 14,
    borderRadius: 999,
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 24,
  },
  buttonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
