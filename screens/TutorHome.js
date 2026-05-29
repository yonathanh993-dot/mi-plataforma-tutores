import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';

export default function TutorHome() {
  // Datos simulados de las próximas clases del Tutor
  const clases = [
    { id: '1', estudiante: 'Juan Pérez', materia: 'Cálculo Integral', hora: '04:00 PM - 05:00 PM', fecha: 'Hoy' },
    { id: '2', estudiante: 'Ana Torres', materia: 'Álgebra Lineal', hora: '10:00 AM - 11:30 AM', fecha: 'Mañana' },
    { id: '3', estudiante: 'Carlos Ruíz', materia: 'Cálculo Diferencial', hora: '02:00 PM - 03:00 PM', fecha: 'Lunes 1 de Junio' },
  ];

  return (
    <View style={styles.container}>
      {/* Cabecera superior */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mis clases</Text>
      </View>

      {/* Lista de clases */}
      <FlatList
        data={clases}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <View style={styles.classCard}>
            <View style={styles.cardHeader}>
              <Text style={styles.materiaText}>{item.materia}</Text>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{item.fecha}</Text>
              </View>
            </View>
            
            <Text style={styles.studentText}>Estudiante: <Text style={styles.boldText}>{item.estudiante}</Text></Text>
            <Text style={styles.timeText}>⏰ {item.hora}</Text>

            <TouchableOpacity style={styles.detailButton}>
              <Text style={styles.detailButtonText}>Ver detalles de la clase</Text>
            </TouchableOpacity>
          </View>
        )}
      />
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
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  listContainer: {
    padding: 20,
  },
  classCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: 15,
    padding: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#eef0f2',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  materiaText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1b4332',
  },
  badge: {
    backgroundColor: '#e3f2fd',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    color: '#0d47a1',
    fontWeight: '600',
  },
  studentText: {
    fontSize: 15,
    color: '#555',
    marginBottom: 4,
  },
  boldText: {
    fontWeight: '600',
    color: '#000',
  },
  timeText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  detailButton: {
    backgroundColor: '#2ec4b6',
    paddingVertical: 8,
    borderRadius: 20,
    alignItems: 'center',
  },
  detailButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});