import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ProfileCard from '@/components/ProfileCard';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Our Team</Text>

      <ProfileCard
        name="Ahmed Elsayed"
        role="Frontend Developer"
      />

      <ProfileCard
        name="Ahmed 2"
        role="Backend Developer"
      />

      <ProfileCard
        name="Ahmed 3"
        role="UI/UX Designer"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1f72ee',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
});
