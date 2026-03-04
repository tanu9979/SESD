import { Command as CommanderCommand } from 'commander';
import { Command } from '../models/Command';
import { Formatter } from '../utils/helpers';
import * as os from 'os';

export class SysInfoCommand extends Command {
  constructor() {
    super('sysinfo', 'Display system information');
  }

  protected configure(command: CommanderCommand): void {
    command.action(() => this.execute());
  }

  execute(): void {
    Formatter.header('System Information');
    Formatter.keyValue('Platform', os.platform());
    Formatter.keyValue('Architecture', os.arch());
    Formatter.keyValue('CPU Cores', os.cpus().length.toString());
    Formatter.keyValue('Total Memory', `${(os.totalmem() / 1024 / 1024 / 1024).toFixed(2)} GB`);
    Formatter.keyValue('Free Memory', `${(os.freemem() / 1024 / 1024 / 1024).toFixed(2)} GB`);
    Formatter.keyValue('Hostname', os.hostname());
    Formatter.keyValue('Home Directory', os.homedir());
    Formatter.keyValue('Uptime', `${(os.uptime() / 3600).toFixed(2)} hours`);
  }
}
