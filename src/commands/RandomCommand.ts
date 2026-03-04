import { Command as CommanderCommand } from 'commander';
import { Command } from '../models/Command';
import chalk from 'chalk';

export class RandomCommand extends Command {
  constructor() {
    super('random', 'Generate random number or string');
  }

  protected configure(command: CommanderCommand): void {
    command
      .option('-m, --min <number>', 'Minimum value', '1')
      .option('-M, --max <number>', 'Maximum value', '100')
      .action((options: any) => this.execute(options));
  }

  execute(options: any): void {
    const min = parseInt(options.min);
    const max = parseInt(options.max);
    const random = Math.floor(Math.random() * (max - min + 1)) + min;
    
    console.log(chalk.magenta('Random Number:'), chalk.white(random));
  }
}
