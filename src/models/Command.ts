import { Command as CommanderCommand } from 'commander';

export abstract class Command {
  protected name: string;
  protected description: string;

  constructor(name: string, description: string) {
    this.name = name;
    this.description = description;
  }

  abstract execute(...args: any[]): Promise<void> | void;

  register(program: CommanderCommand): void {
    const command = program.command(this.name).description(this.description);
    this.configure(command);
  }

  protected abstract configure(command: CommanderCommand): void;
}
