import { getDailyQuote } from "@/services/quotesApi";

describe("Quotes API", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("should fetch daily quote successfully", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,

      json: async () => [
        {
          q: "Success is built on daily habits.",

          a: "Unknown",
        },
      ],
    });

    const result = await getDailyQuote();

    expect(result).toEqual({
      q: "Success is built on daily habits.",

      a: "Unknown",
    });
  });

  test("should handle API error", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
    });

    await expect(getDailyQuote()).rejects.toThrow(
      "Could not fetch daily quote",
    );
  });
});
