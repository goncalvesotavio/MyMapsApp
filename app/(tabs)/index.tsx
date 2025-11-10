import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  TextInput,
  SafeAreaView,
  Keyboard,
  Alert,
  TouchableOpacity
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import Constants from 'expo-constants';
import { Ionicons } from '@expo/vector-icons';

/**
 * Tela principal do mapa (Index).
 * Renderiza um MapView em tela cheia com uma barra de pesquisa flutuante.
 */
export default function Index() {

  const mapRef = useRef(null);
  const [searchText, setSearchText] = useState('');

  const initialRegion = {
    latitude: -23.55052,
    longitude: -46.633308,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  };


   // Busca as coordenadas geográficas do local pesquisado usando a API de Geocoding do Google e, em caso de sucesso, anima o mapa para a nova região.
 
  const handleSearch = async () => {
    Keyboard.dismiss();
    if (!searchText) return;

    const apiKey = Constants.expoConfig?.extra?.googleMapsApiKey;

    if (!apiKey) {
      Alert.alert("Erro", "API Key não encontrada.");
      return;
    }

    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(searchText)}&key=${apiKey}`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      if (data.status === 'OK' && data.results.length > 0) {
        const { lat, lng } = data.results[0].geometry.location;
        const newRegion = {
          latitude: lat,
          longitude: lng,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        };

        // Usa a referência do mapa para chamar a função de animação
        mapRef.current?.animateToRegion(newRegion, 1000);

      } else {
        Alert.alert("Erro", "Localização não encontrada.");
      }
    } catch (error) {
      console.error(error);
      Alert.alert("Erro", "Não foi possível conectar ao serviço de busca.");
    }
  };

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={initialRegion}
      >
        <Marker
          coordinate={initialRegion}
          title={"São Paulo"}
        />
      </MapView>

      <SafeAreaView style={styles.uiContainer}>
        <View style={styles.searchBox}>
          <TextInput
            style={styles.searchInput}
            placeholder="Para onde vamos?"
            placeholderTextColor="#888"
            value={searchText}
            onChangeText={setSearchText}
            onSubmitEditing={handleSearch}
          />
          <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
            <Ionicons name="search" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

// Folha de estilos para o componente
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  uiContainer: {
    ...StyleSheet.absoluteFillObject,
    pointerEvents: "box-none",
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  searchBox: {
    pointerEvents: "auto",
    marginTop: 40,
    width: '100%',
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    fontSize: 16,
    color: '#333',
    borderWidth: 0,
  },
  searchButton: {
    width: 40,
    height: 40,
    marginRight: 5,
    backgroundColor: '#007AFF',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});