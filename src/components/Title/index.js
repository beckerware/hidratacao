import { StyleSheet, Text, View } from 'react-native';

export default function Title() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Hidratação Diária</Text>
      <Text style={styles.subheading}>Calcule quantos litros de água beber por dia</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: 24,
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    color: '#0a4d8c',
  },
  subheading: {
    marginTop: 4,
    fontSize: 14,
    color: '#3b6ea5',
  },
});
