import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  Alert,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Titulo from '../components/Titulo';

const LoginScreen = ({ navigation }) => {
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSignIn = () => {
    if (usuario.trim() === '' || password.trim() === '') {
      Alert.alert('Error', 'Debes ingresar usuario y contraseña');
      return;
    }
    Alert.alert('Autenticado', '¡El usuario ha sido autenticado!');
    navigation.replace('Main');
  };

  return (
    <LinearGradient
      colors={['#0f2027', '#203a43', '#2c5364']}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.inner}
      >
        <View style={styles.header}>
          <Titulo nombre="Cristian Gonzalez" />
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Usuario</Text>
          <TextInput
            style={styles.input}
            placeholder="Escribe tu usuario"
            placeholderTextColor="#888"
            value={usuario}
            onChangeText={setUsuario}
          />

          <Text style={styles.label}>Contraseña</Text>
          <View style={styles.passwordContainer}>
            <TextInput
              style={[styles.input, { flex: 1, marginBottom: 0 }]}
              placeholder="Escribe tu contraseña"
              placeholderTextColor="#888"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.eyeButton}
            >
              <Text style={{ color: '#bbb', fontSize: 14 }}>
                {showPassword ? '🙈' : '👁️'}
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.button} onPress={handleSignIn}>
            <LinearGradient
              colors={['#141E30', '#243B55']}
              style={styles.buttonGradient}
            >
              <Text style={styles.buttonText}>Iniciar sesión</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => Alert.alert('Recuperar contraseña')}>
            <Text style={styles.linkText}>¿Olvidaste tu contraseña?</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inner: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 25,
  },
  header: {
    alignItems: 'center',
    marginBottom: 35,
  },
  subtitle: {
    color: '#dfe6e9',
    fontSize: 16,
    opacity: 0.8,
  },
  card: {
    backgroundColor: 'rgba(30, 39, 46, 0.9)',
    borderRadius: 25,
    padding: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  label: {
    fontSize: 14,
    color: '#b2bec3',
    marginBottom: 6,
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#2d3436',
    borderRadius: 15,
    height: 45,
    paddingHorizontal: 15,
    marginBottom: 20,
    fontSize: 15,
    color: '#f5f6fa',
    borderWidth: 1,
    borderColor: '#3c4043',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  eyeButton: {
    paddingHorizontal: 10,
  },
  button: {
    borderRadius: 20,
    overflow: 'hidden',
    marginTop: 10,
  },
  buttonGradient: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    borderRadius: 20,
  },
  buttonText: {
    color: '#f5f6fa',
    fontSize: 17,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  linkText: {
    marginTop: 15,
    color: '#74b9ff',
    textAlign: 'center',
    fontWeight: '500',
  },
});

export default LoginScreen;
