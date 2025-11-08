import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import { doc, getDoc } from 'firebase/firestore';
import { db } from './firebaseConfig';
import type { DetailScreenProps } from './navigationTypes';

export default function DetailScreen({ route }: DetailScreenProps) {
  
  const { perritoId } = route.params;
  
  const [perrito, setPerrito] = useState<any>(null); 

  async function CargarPerritoEspecifico() {
    try {
      const docRef = doc(db, "perritos", perritoId);
      const docSnapshot = await getDoc(docRef);

      if (docSnapshot.exists()) {
        setPerrito(docSnapshot.data());
      } else {
        console.log("No se encontró el documento!");
      }
    } catch (e) {
      console.error("Error al cargar el documento: ", e);
    }
  }

  useEffect(() => {
    CargarPerritoEspecifico();
  }, [perritoId]); 

  if (!perrito) {
    return (
      <View>
        <Text>Buscando...</Text>
      </View>
    );
  }

  return (
    <View>
      <Text>Detalle</Text>
      
      <Text>ID: {perritoId}</Text>
      <Text>Nombre: {perrito.nombre}</Text>
      <Text>Raza: {perrito.raza}</Text>
      <Text>Edad: {perrito.edad}</Text>
    </View>
  );
}