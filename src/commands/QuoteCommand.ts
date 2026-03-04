import { Command as CommanderCommand } from 'commander';
import { Command } from '../models/Command';
import { QuoteService } from '../services/QuoteService';
import { Formatter } from '../utils/helpers';
import ora from 'ora';
import chalk from 'chalk';

export class QuoteCommand extends Command {
  private service: QuoteService;

  constructor() {
    super('quote', 'Get a random inspirational quote');
    this.service = new QuoteService();
  }

  protected configure(command: CommanderCommand): void {
    command
      .option('-t, --tag <tag>', 'Filter by tag (e.g., wisdom, success)')
      .action((options: any) => this.execute(options));
  }

  async execute(options: any): Promise<void> {
    const spinner = ora('Fetching quote...').start();

    try {
      const quote = options.tag 
        ? await this.service.getQuoteByTag(options.tag)
        : await this.service.getRandomQuote();
      
      spinner.succeed('Quote fetched');
      
      console.log(chalk.italic.cyan(`\n"${quote.content}"\n`));
      console.log(chalk.gray(`— ${quote.author}`));
      if (quote.tags.length > 0) {
        console.log(chalk.yellow(`Tags: ${quote.tags.join(', ')}`));
      }
    } catch (error) {
      spinner.fail('Failed to fetch quote');
      Formatter.error('API error or invalid tag');
    }
  }
}
