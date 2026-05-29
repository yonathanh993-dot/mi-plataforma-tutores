import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';

export default function ChatScreen({ route }) {
  const { name } = route.params; // nombre del estudiante o tutor
  const [messages, setMessages] = useState([
    { id:'1', text:'Hola 👋', sender:'other' },
    { id:'2', text:'Bienvenido al chat', sender:'me' }
  ]);
  const [input, setInput] = useState('');

  const sendMessage = () => {
    if(input.trim() === '') return;
    const newMessage = { id: Date.now().toString(), text: input, sender:'me' };
    setMessages([...messages, newMessage]);
    setInput('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Chat con {name}</Text>
      <FlatList
        data={messages}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <View style={[
            styles.messageBubble,
            item.sender === 'me' ? styles.myMessage : styles.otherMessage
          ]}>
            <Text style={styles.messageText}>{item.text}</Text>
          </View>
        )}
      />
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Escribe un mensaje..."
          value={input}
          onChangeText={setInput}
        />
        <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
          <Text style={styles.sendText}>Enviar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, backgroundColor:'#f0f4f8', padding:10 },
  header:{ fontSize:18, fontWeight:'bold', marginBottom:10 },
  messageBubble:{ padding:10, borderRadius:10, marginVertical:5, maxWidth:'70%' },
  myMessage:{ backgroundColor:'#007bff', alignSelf:'flex-end' },
  otherMessage:{ backgroundColor:'#e6e6e6', alignSelf:'flex-start' },
  messageText:{ color:'#fff' },
  inputContainer:{ flexDirection:'row', alignItems:'center', marginTop:'auto' },
  input:{ flex:1, borderWidth:1, borderColor:'#ccc', borderRadius:20, paddingHorizontal:15, height:40, backgroundColor:'#fff' },
  sendButton:{ marginLeft:10, backgroundColor:'#007bff', paddingHorizontal:20, paddingVertical:10, borderRadius:20 },
  sendText:{ color:'#fff', fontWeight:'bold' }
});
