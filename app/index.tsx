import { useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import CustomButton from '../components/CustomButton';
import ProfileHeader from '../components/ProfileHeader';
import SkillBadge from '../components/SkillBadge';

export default function Index() {
  const router = useRouter();
  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.safe}>
        <View style={styles.hero}>
          <ProfileHeader
            name="amal nciri  "
            bio="Développeur mobile passionné par React Native et UI design ."
            image={require('../assets/profile.gif')}
          />

          <View style={styles.actions}>
            <CustomButton title="Suivre" variant="primary" />
            <CustomButton title="Contact" variant="secondary" onPress={() => router.push('/contact')} />
          </View>
        </View>

        <View style={styles.features}>
          {['React Native', 'TypeScript', 'UI/UX', 'Expo', 'Flexbox', 'Animations'].map(
            (skill) => (
              <SkillBadge key={skill} label={skill} />
            )
          )}
        </View>

        <Text style={styles.footer}></Text>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  safe: {
    flex: 1,
    paddingHorizontal: 24,
  },
  bgCircleOne: {
    position: 'absolute',
    width: 320,
    height: 320,
    borderRadius: 320,
    backgroundColor: 'rgba(56, 189, 248, 0.15)', // cyan-400 @ 15%
    top: -60,
    right: -80,
  },
  bgCircleTwo: {
    position: 'absolute',
    width: 420,
    height: 420,
    borderRadius: 420,
    backgroundColor: 'rgba(168, 85, 247, 0.12)', // violet-500 @ 12%
    bottom: -120,
    left: -120,
  },
  hero: {
    alignItems: 'center',
    paddingTop: 48,
  },
  logo: {
    width: 140,
    height: 140,
    borderRadius: 70,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  logoImage: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
  },

  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#f8fafc',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#cbd5e1',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 22,
    lineHeight: 22,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
  },
  primaryBtn: {
    backgroundColor: '#22d3ee',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12,
    shadowColor: '#22d3ee',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 6,
  },
  primaryBtnText: {
    color: '#0c4a6e',
    fontWeight: '800',
    fontSize: 16,
    letterSpacing: 0.3,
  },
  secondaryBtn: {
    backgroundColor: 'transparent',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.35)',
  },
  secondaryBtnText: {
    color: '#e2e8f0',
    fontWeight: '700',
    fontSize: 16,
    letterSpacing: 0.3,
  },
  features: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
    marginTop: 28,
    paddingHorizontal: 6,
  },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  chipText: {
    color: '#cbd5e1',
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  footer: {
    textAlign: 'center',
    color: '#94a3b8',
    marginTop: 36,
    marginBottom: 20,
    fontSize: 13,
  },
});
