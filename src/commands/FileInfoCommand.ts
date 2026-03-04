import { Command as CommanderCommand } from 'commander';
import { Command } from '../models/Command';
import { Formatter } from '../utils/helpers';
import * as fs from 'fs';
import * as path from 'path';

export class FileInfoCommand extends Command {
  constructor() {
    super('fileinfo <filename>', 'Display file information');
  }

  protected configure(command: CommanderCommand): void {
    command.action((filename: string) => this.execute(filename));
  }

  execute(filename: string): void {
    try {
      const stats = fs.statSync(filename);
      const ext = path.extname(filename);
      
      Formatter.header('File Information');
      Formatter.keyValue('Name', path.basename(filename));
      Formatter.keyValue('Path', path.resolve(filename));
      Formatter.keyValue('Size', `${stats.size} bytes`);
      Formatter.keyValue('Extension', ext || 'none');
      Formatter.keyValue('Created', stats.birthtime.toLocaleString());
      Formatter.keyValue('Modified', stats.mtime.toLocaleString());
      Formatter.keyValue('Is Directory', stats.isDirectory() ? 'Yes' : 'No');
    } catch (error) {
      Formatter.error(`File not found: ${filename}`);
    }
  }
}
