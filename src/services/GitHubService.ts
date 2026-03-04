import axios from 'axios';

export class GitHubService {
  private baseUrl = 'https://api.github.com';

  async getUserInfo(username: string): Promise<any> {
    const response = await axios.get(`${this.baseUrl}/users/${username}`);
    return response.data;
  }

  async getUserRepos(username: string): Promise<any[]> {
    const response = await axios.get(`${this.baseUrl}/users/${username}/repos?sort=updated&per_page=5`);
    return response.data;
  }
}
