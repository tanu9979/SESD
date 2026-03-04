import chalk from 'chalk';

export class Formatter {
  static success(message: string): void {
    console.log(chalk.green('✓'), message);
  }

  static error(message: string): void {
    console.log(chalk.red('✗'), message);
  }

  static info(message: string): void {
    console.log(chalk.blue('ℹ'), message);
  }

  static warning(message: string): void {
    console.log(chalk.yellow('⚠'), message);
  }

  static header(message: string): void {
    console.log(chalk.bold.cyan(`\n${message}\n${'='.repeat(message.length)}`));
  }

  static keyValue(key: string, value: string): void {
    console.log(chalk.gray(`${key}:`), chalk.white(value));
  }
}

export class Validator {
  static isValidNumber(value: string): boolean {
    return !isNaN(parseFloat(value)) && isFinite(Number(value));
  }

  static isValidEmail(email: string): boolean {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  static isNotEmpty(value: string): boolean {
    return value.trim().length > 0;
  }
}
