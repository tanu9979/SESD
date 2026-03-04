import { Command as CommanderCommand } from 'commander';
import { Command } from '../models/Command';
import { GitHubService } from '../services/GitHubService';
import { Formatter } from '../utils/helpers';
import ora from 'ora';
import chalk from 'chalk';

export class GitHubCommand extends Command {
  private service: GitHubService;

  constructor() {
    super('github <username>', 'Fetch GitHub user information');
    this.service = new GitHubService();
  }

  protected configure(command: CommanderCommand): void {
    command
      .option('-r, --repos', 'Show recent repositories')
      .action((username: string, options: any) => this.execute(username, options));
  }

  async execute(username: string, options: any): Promise<void> {
    const spinner = ora('Fetching GitHub data...').start();

    try {
      const user = await this.service.getUserInfo(username);
      spinner.succeed('Data fetched successfully');

      Formatter.header(`GitHub Profile: ${user.login}`);
      Formatter.keyValue('Name', user.name || 'N/A');
      Formatter.keyValue('Bio', user.bio || 'N/A');
      Formatter.keyValue('Public Repos', user.public_repos);
      Formatter.keyValue('Followers', user.followers);
      Formatter.keyValue('Following', user.following);
      Formatter.keyValue('Profile', user.html_url);

      if (options.repos) {
        const repos = await this.service.getUserRepos(username);
        console.log(chalk.cyan('\nRecent Repositories:'));
        repos.forEach((repo, i) => {
          console.log(chalk.gray(`${i + 1}.`), chalk.white(repo.name), chalk.yellow(`⭐ ${repo.stargazers_count}`));
        });
      }
    } catch (error) {
      spinner.fail('Failed to fetch data');
      Formatter.error('User not found or API error');
    }
  }
}
