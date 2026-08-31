import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StatusBar, StyleSheet, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useNavigation } from '@react-navigation/native';
import { Account } from 'react-native-appwrite'; // Import Appwrite Account class
import client from '../lib/appwrite'; // Import Appwrite client configuration

const SignIn = () => {
  const [selectedSchool, setSelectedSchool] = useState('');
  const [selectedRole, setSelectedRole] = useState('');
  const [email, setemail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigation = useNavigation(); // Hook for navigation
  const account = new Account(client); // Initialize Appwrite Account instance

  const handleSignIn = async () => {
    if (!selectedSchool || !selectedRole || !email || !password) {
      Alert.alert('Error', 'Please fill all the fields.');
      return;
    }

    try {
      setIsSubmitting(true);
      const session = await account.createSession(email, password);
      console.log('Sign-In Successful:', session);

      // Navigate to the Home screen after success
      navigation.reset({
        index: 0,
        routes: [{ name: 'Home' }], // Ensures no back navigation to SignIn
      });
    } catch (error) {
      console.error('Sign-In Error:', error);
      Alert.alert('Error', error.message || 'An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="black" barStyle="light-content" />

      <Text style={styles.title}>Welcome</Text>
      <Text style={styles.subtitle}>Sign in to your account</Text>

      <View style={styles.dropdown}>
        <Picker
          selectedValue={selectedSchool}
          onValueChange={(itemValue) => setSelectedSchool(itemValue)}
        >
          <Picker.Item label="Select School" value="" />
          <Picker.Item label="School A" value="school_a" />
          <Picker.Item label="School B" value="school_b" />
        </Picker>
      </View>

      <View style={styles.dropdown}>
        <Picker
          selectedValue={selectedRole}
          onValueChange={(itemValue) => setSelectedRole(itemValue)}
        >
          <Picker.Item label="Select Role" value="" />
          <Picker.Item label="Teacher" value="teacher" />
          <Picker.Item label="Parent" value="parent" />
        </Picker>
      </View>

      <TextInput
  style={styles.input}
  placeholder="email"
  value={email}
  onChangeText={setemail}
  keyboardType="email-address"
  placeholderTextColor="#000000"
/>


      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        placeholderTextColor="#000000"
      />

      <TouchableOpacity
        style={[styles.button, isSubmitting && { backgroundColor: '#999999' }]} // Gray out button if submitting
        onPress={handleSignIn}
        disabled={isSubmitting} // Disable button if submitting
      >
        <Text style={styles.buttonText}>
          {isSubmitting ? 'Signing In...' : 'Sign In'}
        </Text>
      </TouchableOpacity>

      <Text
        style={styles.forgotPasswordText}
        onPress={() => navigation.navigate('ForgotPassword')}
      >
        Forgot your password?
      </Text>

      <Text style={styles.footerText}>
        Don't have an account?{' '}
        <Text
          onPress={() => navigation.navigate('SignUp')}
          style={styles.signupLink}
        >
          Sign up
        </Text>
      </Text>
    </View>
  );
};

export default SignIn;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#101010',
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 50,
    color: '#000000',
  },
  dropdown: {
    borderWidth: 1,
    borderColor: '#000000',
    borderRadius: 8,
    marginBottom: 16,
    width: '100%',
  },
  input: {
    borderWidth: 1,
    borderColor: '#000000',
    borderRadius: 8,
    padding: 18,
    marginBottom: 16,
    width: '100%',
    fontSize: 16,
    color: '#000000',
  },
  button: {
    backgroundColor: '#335BFC',
    borderRadius: 8,
    alignItems: 'center',
    paddingVertical: 12,
    width: '100%',
    marginBottom: 16,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  footerText: {
    fontSize: 14,
    color: '#000000',
  },
  forgotPasswordText: {
    color: 'blue',
    fontSize: 14,
    marginBottom: 16,
  },
  signupLink: {
    color: 'blue',
    fontWeight: 'bold',
  },
});
