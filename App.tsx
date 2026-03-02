import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, { PROVIDER_GOOGLE } from 'react-native-maps';
import {useEffect, useRef} from 'react';

const initialRegion = {
  latitude: 41.5023,
  longitude: -90.5504,
  latitudeDelta: 1,
  longitudeDelta: 1,
}


export default function App() {

  const mapRef = useRef<MapView>();

  const focusMap = () => {}
  return (
    <View style={{flex: 1}}>
      <MapView style={StyleSheet.absoluteFill} 
        initialRegion={initialRegion}
        provider = {PROVIDER_GOOGLE}
        showsUserLocation
        showsMyLocationButton
        mapPadding={{ top: 40, right: 0, bottom: 0, left: 0 }}
        ref={mapRef}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
