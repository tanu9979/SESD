import { Command as CommanderCommand } from 'commander';
import { Command } from '../models/Command';
import chalk from 'chalk';
import { randomUUID } from 'crypto';

export class UuidCommand extends Command {
  constructor() {
    super('uuid', 'Generate a UUID');
  }

  protected configure(command: CommanderCommand): void {
    command
      .option('-c, --count <number>', 'Number of UUIDs to generate', '1')
      .action((options: any) => this.execute(options));
  }

  execute(options: any): void {
    const count = parseInt(options.count);
    
    console.log(chalk.cyan('Generated UUID(s):'));
    for (let i = 0; i < count; i++) {
      console.log(chalk.white(randomUUID()));
    }
  }
}
