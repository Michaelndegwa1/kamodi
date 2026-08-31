import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';
import { Link } from 'expo-router'; // Import Link from expo-router

export default function App() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f5f5' }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#1f2937' }}>School360</Text>
      <StatusBar style="auto" />
      <Link href="/SignIn" style={{ fontSize: 18, color: '#3b82f6', textDecorationLine: 'underline' }}>
        Sign In
      </Link>
    </View>
  );
}
