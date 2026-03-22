import { useState } from 'react';
import {
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function Form() {
  const [weight, setWeight] = useState('');
  const [exerciseMinutes, setExerciseMinutes] = useState('');
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState('');

  const handleCalculate = () => {
    const weightNumber = parseFloat(weight.replace(',', '.'));
    const exerciseNumber = parseInt(exerciseMinutes, 10) || 0;

    if (Number.isNaN(weightNumber) || weightNumber <= 0) {
      setMessage('Informe um peso válido em kg.');
      setResult(null);
      return;
    }

    // recomendação base: ~35 ml/kg
    const baseMl = weightNumber * 35;

    // água extra: +500 ml a cada 30 min de exercício (arredonda para baixo)
    const extraBlocks = Math.floor(exerciseNumber / 30);
    const extraMl = extraBlocks * 500;

    const totalLiters = (baseMl + extraMl) / 1000;
    setResult(totalLiters);
    setMessage(
      extraMl > 0
        ? 'Incluímos 500 ml para cada 30 minutos de atividade.'
        : 'Meta baseada em 35 ml/kg.'
    );

    Keyboard.dismiss();
  };

  const handleReset = () => {
    setWeight('');
    setExerciseMinutes('');
    setResult(null);
    setMessage('');
  };

  return (
    <View style={styles.form}>
      <Text style={styles.label}>Peso (kg)</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: 68.5"
        keyboardType="decimal-pad"
        value={weight}
        onChangeText={setWeight}
      />

      <Text style={styles.label}>Minutos de exercício/dia (opcional)</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: 45"
        keyboardType="number-pad"
        value={exerciseMinutes}
        onChangeText={setExerciseMinutes}
      />

      <TouchableOpacity style={styles.button} onPress={handleCalculate}>
        <Text style={styles.buttonText}>Calcular</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.secondaryButton]}
        onPress={handleReset}
      >
        <Text style={[styles.buttonText, styles.secondaryButtonText]}>Limpar</Text>
      </TouchableOpacity>

      {result !== null && (
        <View style={styles.resultBox}>
          <Text style={styles.resultTitle}>Quantidade recomendada</Text>
          <Text style={styles.resultValue}>{result.toFixed(2)} L / dia</Text>
          {message.length > 0 && <Text style={styles.helper}>{message}</Text>}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    gap: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  label: {
    fontWeight: '600',
    color: '#0a4d8c',
  },
  input: {
    borderWidth: 1,
    borderColor: '#b5d4f5',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: '#f7fbff',
  },
  button: {
    backgroundColor: '#0a84ff',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  secondaryButton: {
    backgroundColor: '#e8f4ff',
    borderWidth: 1,
    borderColor: '#b5d4f5',
  },
  secondaryButtonText: {
    color: '#0a4d8c',
  },
  resultBox: {
    marginTop: 8,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#f0f7ff',
    borderWidth: 1,
    borderColor: '#c8e1ff',
  },
  resultTitle: {
    fontSize: 14,
    color: '#0a4d8c',
    marginBottom: 4,
    fontWeight: '600',
  },
  resultValue: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0a84ff',
  },
  helper: {
    marginTop: 6,
    color: '#3b6ea5',
  },
});
