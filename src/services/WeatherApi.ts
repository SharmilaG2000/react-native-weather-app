import axios from 'axios';

const API_KEY = 'bd8b138dd7e74a2c367a2de77bca9352';

export const getWeather = async (city : string) => {
    const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    return response.data;
}