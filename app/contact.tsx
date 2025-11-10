import React from 'react';
import { SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import CustomButton from '../components/CustomButton';

export default function ContactScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.root}>
      <Stack.Screen options={{ title: 'Contact', headerShown: true }} />

      <View style={styles.container}>
        <Text style={styles.title}>Contactez-moi</Text>
        <Text style={styles.subtitle}>Laissez un message et je vous répondrai rapidement.</Text>

        <View style={styles.form}>
          <TextInput placeholder="Votre nom" placeholderTextColor="#94a3b8" style={styles.input} />
          <TextInput placeholder="Email" placeholderTextColor="#94a3b8" keyboardType="email-address" style={styles.input} />
          <TextInput
            placeholder="Message"
            placeholderTextColor="#94a3b8"
            style={[styles.input, styles.textarea]}
            multiline
            numberOfLines={4}
          />
        </View>

        <View style={styles.actions}>
          <CustomButton title="Envoyer" variant="primary" onPress={() => {}} />
          <CustomButton title="Retour" variant="secondary" onPress={() => router.back()} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  container: {
    flex: 1,
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#f8fafc',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#cbd5e1',
    marginBottom: 20,
  },
  form: {
    gap: 12,
  },
  input: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    color: '#e2e8f0',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  textarea: {
    height: 120,
    textAlignVertical: 'top',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 18,
  },
});
