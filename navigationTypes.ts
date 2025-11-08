// Archivo: navigationTypes.ts
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

// Define la estructura de datos de tu colección "perritos"
// Asegúrate de que coincida con los campos que creaste en Firestore
export type Perrito = {
  id: string;
  nombre: string;
  raza: string;
  edad: number; // O string, dependiendo de cómo lo guardaste
};

// Define las pantallas y los parámetros que reciben
export type RootStackParamList = {
  Home: undefined; // La pantalla Home no recibe parámetros
  Detail: { perritoId: string }; // La pantalla Detail recibe el ID
};

// Tipos para las props de cada pantalla
export type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;
export type DetailScreenProps = NativeStackScreenProps<RootStackParamList, 'Detail'>;