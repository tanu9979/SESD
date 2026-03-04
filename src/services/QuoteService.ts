import axios from 'axios';

export class QuoteService {
  private baseUrl = 'https://api.quotable.io';

  async getRandomQuote(): Promise<any> {
    const response = await axios.get(`${this.baseUrl}/random`);
    return response.data;
  }

  async getQuoteByTag(tag: string): Promise<any> {
    const response = await axios.get(`${this.baseUrl}/random?tags=${tag}`);
    return response.data;
  }
}
