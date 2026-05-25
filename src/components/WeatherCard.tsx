import React from 'react';
import {
    View,
    Text,
    StyleSheet,
} from 'react-native';

type Props = {
    weather : any;
}

export default function WeatherCard ({ weather } : Props){
    return (
        <View style = {styles.card}>
            <Text style={styles.temperature}>{weather.main.temp}°C</Text>
            <Text style = {styles.city}>{weather.name}</Text>
            <Text style = {styles.codition}>{weather.weather[0].main}</Text>
            <View style = {styles.infoContainer}>
                <Text style = {styles.info}>Humidity : {weather.main.humidity}%</Text>
                <Text style = {styles.info}>Wind: {weather.wind.speed} km/h</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    card :{
        backgroundColor : 'rgba(255,255,255,0.2)',
        width : '100%',
        padding : 25,
        borderRadius : 20,
        alignItems : 'center',
        marginTop : 30,
    },

    temperature : {
        fontSize : 60,
        fontWeight : 'bold',
        color : '#fff',
    },

    city : {
        fontSize : 32,
        color : '#fff',
        fontWeight : '600',
        marginTop : 10,
    },

    codition : {
        fontSize : 22,
        color : '#fff',
        marginTop : 5,
        marginBottom : 20,
    },

    infoContainer : {
        width : '100%',
    },

    info :{
        fontSize : 18,
        color : '#fff',
        marginVertical : 5,
    },
});