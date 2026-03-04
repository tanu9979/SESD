import { Command as CommanderCommand } from 'commander';
import { Command } from '../models/Command';
import { Formatter } from '../utils/helpers';
import chalk from 'chalk';

export class Base64Command extends Command {
  constructor() {
    super('base64 <action> <text>', 'Encode or decode base64');
  }

  protected configure(command: CommanderCommand): void {
    command.action((action: string, text: string) => this.execute(action, text));
  }

  execute(action: string, text: string): void {
    try {
      if (action === 'encode') {
        const encoded = Buffer.from(text).toString('base64');
        console.log(chalk.green('Encoded:'), chalk.white(encoded));
      } else if (action === 'decode') {
        const decoded = Buffer.from(text, 'base64').toString('utf-8');
        console.log(chalk.green('Decoded:'), chalk.white(decoded));
      } else {
        Formatter.error('Invalid action. Use: encode or decode');
      }
    } catch (error) {
      Formatter.error('Invalid input for base64 operation');
    }
  }
}
