import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { collection, getDocs } from 'firebase/firestore';
import { db } from './firebaseConfig';
import type { HomeScreenProps, Perrito } from './navigationTypes';

export default function HomeScreen({ navigation }: HomeScreenProps) {
  
  const [perritos, setPerritos] = useState<Perrito[]>([]); 

  async function CargarPerritos() {
    try {
      const perritosCollection = collection(db, "perritos");
      const querySnapshot = await getDocs(perritosCollection);

      const dataArray = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Perrito[];

      setPerritos(dataArray);

    } catch (e) {
      console.error("Error al cargar documentos: ", e);
    }
  }

  useEffect(() => {
    CargarPerritos();
  }, []);

  const handlePress = (id: string) => {
    navigation.navigate('Detail', { perritoId: id });
  };

  const renderItem = ({ item }: { item: Perrito }) => (
    <TouchableOpacity onPress={() => handlePress(item.id)}>
      <Text>
        {item.nombre}
      </Text> 
    </TouchableOpacity>
  );

  return (
    <View> 
      <FlatList
        data={perritos}
        renderItem={renderItem}
        keyExtractor={item => item.id}
      />
    </View>
  );
}