import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

const chats = [
  { id:'1', tutor:'María Gómez', lastMessage:'Revisa el ejercicio 3' },
  { id:'2', tutor:'Carlos Ruiz', lastMessage:'Clase mañana a las 10am' }
];

export default function StudentChats() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chats del Estudiante</Text>
      <FlatList
        data={chats}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <View style={styles.chatItem}>
            <Text style={styles.name}>{item.tutor}</Text>
            <Text style={styles.message}>{item.lastMessage}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, padding:20 },
  title:{ fontSize:22, fontWeight:'bold', marginBottom:15 },
  chatItem:{ padding:15, borderBottomWidth:1, borderBottomColor:'#ccc' },
  name:{ fontSize:18, fontWeight:'600' },
  message:{ fontSize:14, color:'#555' }
});
