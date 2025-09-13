import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useUser } from '../../context/UserContext';

export default function ProfileScreen() {
  const { email, setEmail } = useUser();
  const router = useRouter();

  const handleLogout = () => {
    setEmail(null);
    router.replace('/');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>📧 Logged in as:</Text>
      <Text style={styles.email}>{email}</Text>
      <TouchableOpacity style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  label: { fontSize: 16, marginBottom: 10 },
  email: { fontSize: 20, fontWeight: 'bold', marginBottom: 30 },
  button: {
    backgroundColor: '#ff4747', // Red background color for Logout
    paddingVertical: 15,
    borderRadius: 5,
    alignItems: 'center',
    width: '100%',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  }
});
