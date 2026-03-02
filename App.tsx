import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import MapView, { PROVIDER_GOOGLE } from 'react-native-maps';
import {useRef} from 'react';

const initialRegion = {
  latitude: 41.5023,
  longitude: -90.5504,
  latitudeDelta: 1,
  longitudeDelta: 1,
}


export default function App() {

  const mapRef = useRef<MapView>();
  return (
    <View style={styles.container}>
      <MapView style={{ width: '100%', height: '100%' }} 
        initialRegion={initialRegion}
        provider = {PROVIDER_GOOGLE}
        showsUserLocation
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
