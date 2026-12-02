import React from 'react'
import { View, Text, StyleSheet } from 'react-native'

interface ProfileCardProps {
  name: string;
  role: string;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ name, role }) => {
    return (
        <View style={styles.card}>
            <Text style={styles.name}>{name}</Text>
            <Text style={styles.role}>{role}</Text>
        </View>
    )
};

const styles = StyleSheet.create({
card: {
    backgroundColor: '#ffffff',
    padding: 20,
    marginVertical: 10,
    marginHorizontal: 20,
    borderRadius: 12,
    elevation: 4,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222222',
  },
  role: {
    fontSize: 16,
    color: '#666666',
    marginTop: 5,
  },
});

export default ProfileCard;