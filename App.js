import React, { useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import SignUpScreen from './screens/SignUpScreen';
import LoginScreen from './screens/LoginScreen';

export default function App() {
  // Initial screen must be SignUp
  const [currentScreen, setCurrentScreen] = useState('SignUp');
  // Array of user objects
  const [users, setUsers] = useState([]);

  const handleRegisterSuccess = (newUser) => {
    setUsers((prevUsers) => [...prevUsers, newUser]);
    setCurrentScreen('Login');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      {currentScreen === 'SignUp' ? (
        <SignUpScreen
          onRegisterSuccess={handleRegisterSuccess}
          onSwitchToLogin={() => setCurrentScreen('Login')}
        />
      ) : (
        <LoginScreen
          users={users}
          onSwitchToSignUp={() => setCurrentScreen('SignUp')}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});
