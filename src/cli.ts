import { Command as CommanderCommand, program } from 'commander';
import { Command } from './models/Command';
import { GreetCommand } from './commands/GreetCommand';
import { TimeCommand } from './commands/TimeCommand';
import { RandomCommand } from './commands/RandomCommand';
import { CalcCommand } from './commands/CalcCommand';
import { FileInfoCommand } from './commands/FileInfoCommand';
import { GitHubCommand } from './commands/GitHubCommand';
import { WeatherCommand } from './commands/WeatherCommand';
import { QuoteCommand } from './commands/QuoteCommand';
import { UuidCommand } from './commands/UuidCommand';
import { Base64Command } from './commands/Base64Command';
import { SysInfoCommand } from './commands/SysInfoCommand';
import { HashCommand } from './commands/HashCommand';

export class CLI {
  private program: CommanderCommand;
  private commands: Command[];

  constructor() {
    this.program = program;
    this.commands = [
      new GreetCommand(),
      new TimeCommand(),
      new RandomCommand(),
      new CalcCommand(),
      new FileInfoCommand(),
      new GitHubCommand(),
      new WeatherCommand(),
      new QuoteCommand(),
      new UuidCommand(),
      new Base64Command(),
      new SysInfoCommand(),
      new HashCommand(),
    ];
  }

  initialize(): void {
    this.program
      .name('nexus')
      .description('A powerful CLI tool with API integrations')
      .version('1.0.0');

    this.commands.forEach(command => command.register(this.program));
  }

  run(): void {
    this.program.parse(process.argv);
  }
}
