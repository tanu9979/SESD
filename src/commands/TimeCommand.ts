import { Command as CommanderCommand } from 'commander';
import { Command } from '../models/Command';
import chalk from 'chalk';

export class TimeCommand extends Command {
  constructor() {
    super('time', 'Display current date and time');
  }

  protected configure(command: CommanderCommand): void {
    command
      .option('-u, --utc', 'Show UTC time')
      .action((options: any) => this.execute(options));
  }

  execute(options: any): void {
    const now = new Date();
    const timeString = options.utc ? now.toUTCString() : now.toLocaleString();
    
    console.log(chalk.cyan('Current Time:'), chalk.white(timeString));
  }
}
