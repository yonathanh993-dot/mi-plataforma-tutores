import React from 'react';
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity } from 'react-native';

export default function TutorChats({ navigation }) {
  const chats = [
    { 
      id:'1', 
      student:'Juan Pérez', 
      lastMessage:'¿Podemos repasar integrales?', 
      time:'10:30 AM', 
      status:'En línea',
      avatar:'https://cdn-icons-png.flaticon.com/512/194/194938.png'
    },
    { 
      id:'2', 
      student:'Ana Torres', 
      lastMessage:'Gracias por la clase de ayer', 
      time:'Ayer', 
      status:'Última conexión 9:00 PM',
      avatar:'https://cdn-icons-png.flaticon.com/512/194/194935.png'
    }
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chats del Tutor</Text>
      <FlatList
        data={chats}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <TouchableOpacity 
            style={styles.chatItem} 
            onPress={() => navigation.navigate('ChatScreen', { name: item.student })}
          >
            <Image source={{uri: item.avatar}} style={styles.avatar} />
            <View style={styles.chatContent}>
              <View style={styles.header}>
                <Text style={styles.name}>{item.student}</Text>
                <Text style={styles.time}>{item.time}</Text>
              </View>
              <Text style={styles.message}>{item.lastMessage}</Text>
              <Text style={styles.status}>{item.status}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, padding:20, backgroundColor:'#f9f9f9' },
  title:{ fontSize:22, fontWeight:'bold', marginBottom:15 },
  chatItem:{ flexDirection:'row', alignItems:'center', paddingVertical:12, borderBottomWidth:1, borderBottomColor:'#ddd' },
  avatar:{ width:50, height:50, borderRadius:25, marginRight:15 },
  chatContent:{ flex:1 },
  header:{ flexDirection:'row', justifyContent:'space-between' },
  name:{ fontSize:18, fontWeight:'600' },
  time:{ fontSize:14, color:'#888' },
  message:{ fontSize:15, color:'#333', marginTop:5 },
  status:{ fontSize:12, color:'#555', marginTop:3 }
});
