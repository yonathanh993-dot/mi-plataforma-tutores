import React from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

export default function StudentHome({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.mainContent}>
        <Text style={styles.headerTitle}>Buscar tutores</Text>
        
        <TextInput 
          style={styles.searchBar} 
          placeholder="Buscar por materia o nombre" 
          placeholderTextColor="#aaa"
        />

        <ScrollView style={styles.list}>
          <TouchableOpacity 
            style={styles.card} 
            onPress={() => navigation.navigate('TutorProfile', { 
              tutorName: 'Camilo Mendoza Chaparro', 
              tutorImg: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200' 
            })}
          >
            <Text style={styles.tutorName}>Camilo Mendoza Chaparro (4.5 ⭐)</Text>
            <Text style={styles.tutorSubject}>Cálculo Diferencial - Álgebra Lineal</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.card} 
            onPress={() => navigation.navigate('TutorProfile', { 
              tutorName: 'María Camila Piragua Gómez', 
              tutorImg: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150' 
            })}
          >
            <Text style={styles.tutorName}>María Camila Piragua Gómez (4.5 ⭐)</Text>
            <Text style={styles.tutorSubject}>Desarrollo basado en plataformas</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.card} 
            onPress={() => navigation.navigate('TutorProfile', { 
              tutorName: 'Juan Sebastián López Ochoa', 
              tutorImg: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150' 
            })}
          >
            <Text style={styles.tutorName}>Juan Sebastián López Ochoa (4.5 ⭐)</Text>
            <Text style={styles.tutorSubject}>Gramática de Inglés - Inglés</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      <View style={styles.footerNav}>
        <TouchableOpacity style={styles.navButton} onPress={() => navigation.navigate('StudentHome')}>
          <Text style={styles.navTextActive}>Inicio</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navButton} onPress={() => navigation.navigate('TutorChats')}>
          <Text style={styles.navText}>Chats</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navButton} onPress={() => navigation.navigate('StudentProfile')}>
          <Text style={styles.navText}>Perfil</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', justifyContent: 'space-between' },
  mainContent: { flex: 1, paddingHorizontal: 20, paddingTop: 20 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', marginTop: 10, marginBottom: 15 },
  searchBar: { height: 45, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, paddingHorizontal: 15, marginBottom: 20 },
  list: { flex: 1 },
  card: { padding: 15, borderWidth: 1, borderColor: '#eee', borderRadius: 8, marginBottom: 12, backgroundColor: '#fcfcfc' },
  tutorName: { fontSize: 16, fontWeight: 'bold', color: '#000' },
  tutorSubject: { fontSize: 14, color: '#666', marginTop: 4 },
  footerNav: { flexDirection: 'row', height: 65, borderTopWidth: 1, borderColor: '#eee', justifyContent: 'space-around', alignItems: 'center', backgroundColor: '#fff', paddingBottom: 5 },
  navButton: { paddingVertical: 10, paddingHorizontal: 20, alignItems: 'center', justifyContent: 'center' },
  navText: { color: '#888', fontWeight: '600', fontSize: 16 },
  navTextActive: { color: '#2ec4b6', fontWeight: 'bold', fontSize: 16 }
});