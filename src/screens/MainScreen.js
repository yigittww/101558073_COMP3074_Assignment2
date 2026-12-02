import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { calculatePay, formatMoney, parseInputs } from '../utils/payCalculator';

export default function MainScreen({ navigation }) {
  const [hours, setHours] = useState('');
  const [hourlyRate, setHourlyRate] = useState('');
  const [taxRate, setTaxRate] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  function handleCalculate() {
    const parsed = parseInputs(hours, hourlyRate, taxRate);
    if (parsed.error) {
      setError(parsed.error);
      setResult(null);
      return;
    }
    setError(null);
    const { hours: h, hourlyRate: r, taxRate: t } = parsed.values;
    setResult(calculatePay(h, r, t));
  }

  function handleClear() {
    setHours('');
    setHourlyRate('');
    setTaxRate('');
    setResult(null);
    setError(null);
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Pay Calculator</Text>
      <Text style={styles.subtitle}>
        Enter your hours, hourly rate and tax rate, then tap Calculate.
      </Text>

      <Text style={styles.label}>Number of hours worked</Text>
      <TextInput
        style={styles.input}
        value={hours}
        onChangeText={setHours}
        placeholder="e.g. 45"
        keyboardType="decimal-pad"
        returnKeyType="next"
      />

      <Text style={styles.label}>Hourly rate ($)</Text>
      <TextInput
        style={styles.input}
        value={hourlyRate}
        onChangeText={setHourlyRate}
        placeholder="e.g. 20"
        keyboardType="decimal-pad"
        returnKeyType="next"
      />

      <Text style={styles.label}>Tax rate (decimal)</Text>
      <TextInput
        style={styles.input}
        value={taxRate}
        onChangeText={setTaxRate}
        placeholder="e.g. 0.13 for 13%"
        keyboardType="decimal-pad"
        returnKeyType="done"
        onSubmitEditing={handleCalculate}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <View style={styles.buttonRow}>
        <Pressable style={styles.calculateButton} onPress={handleCalculate}>
          <Text style={styles.calculateButtonText}>Calculate</Text>
        </Pressable>
        <Pressable style={styles.clearButton} onPress={handleClear}>
          <Text style={styles.clearButtonText}>Clear</Text>
        </Pressable>
      </View>

      {result ? (
        <View style={styles.resultCard}>
          <Text style={styles.resultTitle}>Results</Text>
          <View style={styles.resultRow}>
            <Text style={styles.resultLabel}>Pay</Text>
            <Text style={styles.resultValue}>{formatMoney(result.pay)}</Text>
          </View>
          <View style={styles.resultRow}>
            <Text style={styles.resultLabel}>Overtime pay</Text>
            <Text style={styles.resultValue}>
              {formatMoney(result.overtimePay)}
            </Text>
          </View>
          <View style={styles.resultRow}>
            <Text style={styles.resultLabel}>Total pay</Text>
            <Text style={[styles.resultValue, styles.totalValue]}>
              {formatMoney(result.totalPay)}
            </Text>
          </View>
          <View style={styles.resultRow}>
            <Text style={styles.resultLabel}>Tax</Text>
            <Text style={styles.resultValue}>{formatMoney(result.tax)}</Text>
          </View>
        </View>
      ) : null}

      <Pressable
        style={styles.aboutButton}
        onPress={() => navigation.navigate('About')}
      >
        <Text style={styles.aboutButtonText}>About</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1a1a2e',
  },
  subtitle: {
    marginTop: 6,
    marginBottom: 12,
    fontSize: 15,
    color: '#555',
  },
  label: {
    marginTop: 14,
    marginBottom: 6,
    fontSize: 15,
    fontWeight: '600',
    color: '#222',
  },
  input: {
    borderWidth: 1,
    borderColor: '#b9bec7',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  error: {
    marginTop: 14,
    fontSize: 15,
    color: '#b00020',
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 22,
  },
  calculateButton: {
    flex: 1,
    backgroundColor: '#1565c0',
    borderRadius: 8,
    paddingVertical: 13,
    alignItems: 'center',
    marginRight: 10,
  },
  calculateButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  clearButton: {
    borderWidth: 1,
    borderColor: '#1565c0',
    borderRadius: 8,
    paddingVertical: 13,
    paddingHorizontal: 22,
    alignItems: 'center',
  },
  clearButtonText: {
    color: '#1565c0',
    fontSize: 16,
    fontWeight: '600',
  },
  resultCard: {
    marginTop: 24,
    backgroundColor: '#eef4fb',
    borderRadius: 10,
    padding: 16,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
    color: '#1a1a2e',
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 5,
  },
  resultLabel: {
    fontSize: 16,
    color: '#333',
  },
  resultValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111',
  },
  totalValue: {
    color: '#1565c0',
  },
  aboutButton: {
    marginTop: 28,
    alignItems: 'center',
    paddingVertical: 10,
  },
  aboutButtonText: {
    fontSize: 16,
    color: '#1565c0',
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});
