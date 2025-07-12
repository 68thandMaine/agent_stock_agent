import { createTool } from '@mastra/core/tools';
import { z } from 'zod';

const STOCK_URL =  "https://mastra-stock-data.vercel.app/api/stock-data"
const getStockUrl = (symbol: string) => `${STOCK_URL}?symbol=${symbol}`;

const getStockPrice = async (symbol: string) => {
  const response = await fetch(getStockUrl(symbol));
  if (!response.ok) {
    throw new Error(`Failed to fetch stock price for ${symbol}`);
  }
  const data = await response.json();
    return data.prices["4. close"];
}

export const stockPrices = createTool({
  id: "Get Stock Price",
  inputSchema: z.object({
    symbol: z.string(),
  }),
  description: `Fetches the last day's closing stock price for a given symbol`,
  execute: async ({ context: { symbol } }) => {
    console.log("Using tool to fetch stock price for", symbol);
    return {
      symbol,
      currentPrice: await getStockPrice(symbol),
    };
  },
});
