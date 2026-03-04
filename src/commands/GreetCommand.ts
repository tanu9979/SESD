import { Command as CommanderCommand } from 'commander';
import { Command } from '../models/Command';
import { Formatter } from '../utils/helpers';
import chalk from 'chalk';

export class GreetCommand extends Command {
  constructor() {
    super('greet <name>', 'Greet a user by name');
  }

  protected configure(command: CommanderCommand): void {
    command
      .option('-f, --formal', 'Use formal greeting')
      .action((name: string, options: any) => this.execute(name, options));
  }

  execute(name: string, options: any): void {
    const greeting = options.formal 
      ? `Good day, ${name}. It's a pleasure to meet you.`
      : `Hey ${name}! 👋 Welcome!`;
    
    console.log(chalk.green(greeting));
  }
}
