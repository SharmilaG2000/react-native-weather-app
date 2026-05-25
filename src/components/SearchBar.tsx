
import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity
} from 'react-native';

export default function App() {
    const [city, setCity] = useState('');
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Weather App</Text>
            <View style={styles.searchContainer} >
                <TextInput
                    placeholder="Search City"
                    style={styles.input}
                    value={city}
                    onChangeText={setCity}
                />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#87CEEB',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 30,
    },

    searchContainer: {
        flexDirection: 'row',
        marginBottom: 30,
    },

    input: {
        backgroundColor: '#fff',
        width: 220,
        padding: 12,
        borderRadius: 10,
        marginRight: 10,
    },

    button: {
        backgroundColor: '#1E90FF',
        padding: 12,
        borderRadius: 10,
    },

    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
    },

    weatherContainer: {
        alignItems: 'center',
    },

    temparature: {
        fontSize: 60,
        fontWeight: 'bold',
        color: '#fff',
    },

    city: {
        fontSize: 32,
        color: '#fff',
        marginBottom: 10,
    },

    info: {
        fontSize: 20,
        color: '#fff',
    },
});