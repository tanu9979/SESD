import { Command as CommanderCommand } from 'commander';
import { Command } from '../models/Command';
import { Formatter } from '../utils/helpers';
import chalk from 'chalk';
import { createHash } from 'crypto';

export class HashCommand extends Command {
  constructor() {
    super('hash <algorithm> <text>', 'Generate hash of text');
  }

  protected configure(command: CommanderCommand): void {
    command.action((algorithm: string, text: string) => this.execute(algorithm, text));
  }

  execute(algorithm: string, text: string): void {
    try {
      const hash = createHash(algorithm).update(text).digest('hex');
      console.log(chalk.green(`${algorithm.toUpperCase()} Hash:`), chalk.white(hash));
    } catch (error) {
      Formatter.error('Invalid algorithm. Try: md5, sha1, sha256, sha512');
    }
  }
}
