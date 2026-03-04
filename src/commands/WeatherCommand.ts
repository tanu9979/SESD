import { Command as CommanderCommand } from 'commander';
import { Command } from '../models/Command';
import { WeatherService } from '../services/WeatherService';
import { Formatter } from '../utils/helpers';
import ora from 'ora';
import chalk from 'chalk';

export class WeatherCommand extends Command {
  private service: WeatherService;

  constructor() {
    super('weather <city>', 'Get weather information for a city');
    this.service = new WeatherService();
  }

  protected configure(command: CommanderCommand): void {
    command
      .option('-d, --detailed', 'Show detailed weather')
      .action((city: string, options: any) => this.execute(city, options));
  }

  async execute(city: string, options: any): Promise<void> {
    const spinner = ora('Fetching weather data...').start();

    try {
      if (options.detailed) {
        const data = await this.service.getDetailedWeather(city);
        spinner.succeed('Weather data fetched');
        
        const current = data.current_condition[0];
        Formatter.header(`Weather in ${city}`);
        Formatter.keyValue('Temperature', `${current.temp_C}°C / ${current.temp_F}°F`);
        Formatter.keyValue('Feels Like', `${current.FeelsLikeC}°C`);
        Formatter.keyValue('Condition', current.weatherDesc[0].value);
        Formatter.keyValue('Humidity', `${current.humidity}%`);
        Formatter.keyValue('Wind Speed', `${current.windspeedKmph} km/h`);
      } else {
        const weather = await this.service.getWeather(city);
        spinner.succeed('Weather data fetched');
        console.log(chalk.cyan(weather));
      }
    } catch (error) {
      spinner.fail('Failed to fetch weather');
      Formatter.error('City not found or API error');
    }
  }
}
