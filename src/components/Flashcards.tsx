import { StyleSheet, Text, View } from 'react-native';
export type Flashcard = {
  question: string;
  answer: string;
};
export default function Flashcards({ cards }: { cards: Flashcard[] }) {
  return (
    <View style={styles.list}>
      {cards.map((card, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.question}>{card.question}</Text>
          <Text style={styles.answer}>{card.answer}</Text>
        </View>
      ))}
    </View>
  );
}
const styles = StyleSheet.create({
  list: {
    gap: 8,
    marginBottom: 8,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    padding: 14,
  },
  question: {
    color: '#111827',
    fontWeight: '600',
    fontSize: 16,
  },
  answer: {
    color: '#6b7280',
    marginTop: 6,
    fontSize: 15,
  },
});
