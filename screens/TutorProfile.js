import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';

export default function TutorProfile() {
  return (
    <View style={styles.container}>
      {/* Cabecera superior simple */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Perfil Tutor</Text>
      </View>

      {/* Contenedor de Información del Tutor */}
      <View style={styles.profileCard}>
        <Image 
          source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400' }} 
          style={styles.avatar} 
        />
        <Text style={styles.tutorName}>Camilo Mendoza Chaparro</Text>
        <Text style={styles.statusText}>EN LÍNEA</Text>
      </View>

      {/* Tarjeta de Opciones / Datos adicionales del Tutor */}
      <View style={styles.infoSection}>
        <View style={styles.infoBox}>
          <Text style={styles.infoLabel}>Especialidad</Text>
          <Text style={styles.infoValue}>Cálculo Integral y Álgebra Lineal</Text>
        </View>
        
        <View style={styles.infoBox}>
          <Text style={styles.infoLabel}>Calificación</Text>
          <Text style={styles.infoValue}>⭐ 4.9 (48 reseñas)</Text>
        </View>
      </View>

      {/* Botón para cerrar sesión de manera segura */}
      <TouchableOpacity style={styles.logoutButton}>
        <Text style={styles.logoutText}>Cerrar Sesión</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  profileCard: {
    alignItems: 'center',
    marginVertical: 30,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
    backgroundColor: '#eee',
  },
  tutorName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2ec4b6',
    letterSpacing: 0.5,
  },
  infoSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  infoBox: {
    backgroundColor: '#f9f9f9',
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
  },
  infoLabel: {
    fontSize: 13,
    color: '#888',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  logoutButton: {
    marginHorizontal: 20,
    backgroundColor: '#ff4d4d',
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 20,
  },
  logoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});