// Need review
import { Quote } from "@/types/quote";

export async function getDailyQuote(): Promise<Quote> {
  try {
    const response = await fetch("https://zenquotes.io/api/today");

    if (!response.ok) {
      throw new Error("Failed to load quote");
    }

    const data = await response.json();

    if (
      !Array.isArray(data) ||
      data.length === 0 ||
      typeof data[0].q !== "string" ||
      typeof data[0].a !== "string"
    ) {
      throw new Error("Invalid quote format");
    }

    return {
      q: data[0].q,

      a: data[0].a,
    };
  } catch {
    throw new Error("Could not fetch daily quote");
  }
}
