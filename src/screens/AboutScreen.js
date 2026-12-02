import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function AboutScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.name}>Yigit Alkoc</Text>
        <Text style={styles.id}>Student ID: 101558073</Text>
        <View style={styles.divider} />
        <Text style={styles.detail}>COMP3074 — Mobile Application Development II</Text>
        <Text style={styles.detail}>Assignment 2 — React Native Pay Calculator</Text>
        <Text style={styles.detail}>George Brown College</Text>
      </View>

      <Pressable
        style={styles.backButton}
        onPress={() => navigation.navigate('Main')}
      >
        <Text style={styles.backButtonText}>Back to Main</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f7f8fa',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 22,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  name: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1a1a2e',
  },
  id: {
    marginTop: 6,
    fontSize: 18,
    fontWeight: '600',
    color: '#1565c0',
  },
  divider: {
    height: 1,
    backgroundColor: '#e3e6eb',
    marginVertical: 16,
  },
  detail: {
    fontSize: 15,
    color: '#444',
    marginBottom: 6,
  },
  backButton: {
    marginTop: 24,
    backgroundColor: '#1565c0',
    borderRadius: 8,
    paddingVertical: 13,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
