
import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import { getWeather } from '../services/WeatherApi';
import WeatherCard from '../components/WeatherCard';

export default function HomeScreen() {

  const [city, setCity] = useState('');

  const [weather, setWeather] = useState<any>(null);

  const [loading, setLoading] = useState(false);

  const fetchWeather = async () => {

    if (!city) {
      Alert.alert('Please enter city name');
      return;
    }

    try {

      setLoading(true);

      const data = await getWeather(city);

      setWeather(data);

      setCity('');

    } catch (error) {

      Alert.alert('City not found');

    } finally {

      setLoading(false);

    }
  };

  return (

    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >

      <Text style={styles.title}>
        Weather App
      </Text>

      <View style={styles.searchContainer}>

        <TextInput
          placeholder="Enter City"
          placeholderTextColor="#555"
          style={styles.input}
          value={city}
          onChangeText={setCity}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={fetchWeather}
        >

          <Text style={styles.buttonText}>
            Search
          </Text>

        </TouchableOpacity>

      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#fff" />
      ) : (
        weather && <WeatherCard weather={weather} />
      )}

    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#4A90E2',
    padding: 20,
    justifyContent: 'center',
  },

  title: {
    fontSize: 38,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 40,
  },

  searchContainer: {
    flexDirection: 'row',
  },

  input: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 18,
    height: 55,
  },

  button: {
    backgroundColor: '#1E3A5F',
    marginLeft: 10,
    borderRadius: 12,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },

});

