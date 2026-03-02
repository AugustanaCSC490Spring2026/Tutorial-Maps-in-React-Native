import { StatusBar } from 'expo-status-bar';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, { PROVIDER_GOOGLE, Marker, Callout } from 'react-native-maps';
import {useEffect, useRef} from 'react';
import {markers } from './markers';

const initialRegion = {
  latitude: 41.5023,
  longitude: -90.5504,
  latitudeDelta: 1,
  longitudeDelta: 1,
}


export default function App() {

  const onMarkerSelected = (marker:any) =>{
    Alert.alert(marker.name);
  }
  return (
    <View style={{flex: 1}}>
      <MapView style={StyleSheet.absoluteFill} 
        initialRegion={initialRegion}
        provider = {PROVIDER_GOOGLE}
        showsUserLocation
        showsMyLocationButton
        mapPadding={{ top: 40, right: 0, bottom: 0, left: 0 }}
      >
        {markers.map((marker, index) => (
          <Marker key={index} 
          coordinate={{latitude: marker.latitude, longitude: marker.longitude}}
          title = {marker.name}
          >

            <Callout>
              <View>
                <Text style={styles.calloutText}>{marker.name}</Text>
              </View>
            </Callout>

          </Marker>
        ))}
        </MapView>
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
  callOutWrapper:{
    width: 150,
    height: 50,
  },
  customView: {
    width: 150, 
    height: 50,
    backgroundColor: 'white', 
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
  },
  calloutText: {
    color: 'black',
    fontWeight: 'bold',
  }
});
