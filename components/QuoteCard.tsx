import { getDailyQuote } from "@/services/quotesApi";

import { Quote } from "@/types/quote";

import { useEffect, useState } from "react";

import { StyleSheet, Text, View } from "react-native";

export default function QuoteCard() {
  const [quote, setQuote] = useState<Quote | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(false);

  useEffect(() => {
    async function loadQuote() {
      try {
        const data = await getDailyQuote();

        setQuote(data);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    loadQuote();
  }, []);

  if (loading) {
    return (
      <View style={styles.card}>
        <Text>Loading quote...</Text>
      </View>
    );
  }

  if (error || !quote) {
    return (
      <View style={styles.card}>
        <Text style={styles.quote}>Keep building good habits 🌱</Text>
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <Text style={styles.quote}>"{quote.q}"</Text>

      <Text style={styles.author}>- {quote.a}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "white",

    padding: 16,

    borderRadius: 16,

    marginBottom: 16,

    elevation: 3,
  },

  quote: {
    fontSize: 16,

    fontStyle: "italic",

    marginBottom: 8,
  },

  author: {
    fontSize: 14,

    color: "#666",

    textAlign: "right",
  },
});
