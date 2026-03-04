import axios from 'axios';

export class WeatherService {
  private baseUrl = 'https://wttr.in';

  async getWeather(city: string): Promise<string> {
    const response = await axios.get(`${this.baseUrl}/${city}?format=3`);
    return response.data;
  }

  async getDetailedWeather(city: string): Promise<any> {
    const response = await axios.get(`${this.baseUrl}/${city}?format=j1`);
    return response.data;
  }
}
