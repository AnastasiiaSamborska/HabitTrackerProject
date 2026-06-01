import { Quote } from "@/types/quote";

export async function getDailyQuote(): Promise<Quote> {
  try {
    const response = await fetch("https://zenquotes.io/api/today");

    if (!response.ok) {
      throw new Error("Failed to load quote");
    }

    const data = await response.json();

    return data[0];
  } catch (error) {
    throw new Error("Could not fetch daily quote");
  }
}
