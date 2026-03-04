import { Command as CommanderCommand } from 'commander';
import { Command } from '../models/Command';
import { Formatter, Validator } from '../utils/helpers';
import chalk from 'chalk';

export class CalcCommand extends Command {
  constructor() {
    super('calc <operation> <num1> <num2>', 'Perform calculations');
  }

  protected configure(command: CommanderCommand): void {
    command.action((operation: string, num1: string, num2: string) => 
      this.execute(operation, num1, num2)
    );
  }

  execute(operation: string, num1: string, num2: string): void {
    if (!Validator.isValidNumber(num1) || !Validator.isValidNumber(num2)) {
      Formatter.error('Invalid numbers provided');
      return;
    }

    const a = parseFloat(num1);
    const b = parseFloat(num2);
    let result: number;

    switch (operation.toLowerCase()) {
      case 'add':
        result = a + b;
        break;
      case 'sub':
        result = a - b;
        break;
      case 'mul':
        result = a * b;
        break;
      case 'div':
        result = b !== 0 ? a / b : NaN;
        break;
      default:
        Formatter.error('Invalid operation. Use: add, sub, mul, div');
        return;
    }

    console.log(chalk.green('Result:'), chalk.white(result));
  }
}
