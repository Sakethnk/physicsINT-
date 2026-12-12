import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../lib/auth';
import { colors, space } from '../theme';

export default function SignIn() {
  const { accountsEnabled, signIn, signUp, playAsGuest } = useAuth();
  const [mode, setMode] = useState<'signIn' | 'signUp'>('signIn');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const submit = async () => {
    if (!email.trim() || password.length < 6) {
      setMessage('Enter your email and a password of at least 6 characters.');
      return;
    }
    setBusy(true);
    setMessage(null);
    const error = await (mode === 'signIn' ? signIn : signUp)(email.trim(), password);
    setBusy(false);
    if (error) setMessage(error);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.container}>
        <View style={styles.hero}>
          <Text style={styles.title}>PhysicsINT</Text>
          <Text style={styles.tagline}>
            The laws of physics are breaking. Master Orvel needs you to write them back.
          </Text>
        </View>

        {accountsEnabled ? (
          <View style={styles.form}>
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor={colors.textMuted}
              autoCapitalize="none"
              autoComplete="email"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor={colors.textMuted}
              secureTextEntry
              autoComplete={mode === 'signIn' ? 'current-password' : 'new-password'}
              value={password}
              onChangeText={setPassword}
              onSubmitEditing={submit}
            />
            {message && <Text style={styles.message}>{message}</Text>}
            <Pressable style={[styles.button, styles.primary]} onPress={submit} disabled={busy}>
              {busy ? (
                <ActivityIndicator color={colors.bg} />
              ) : (
                <Text style={styles.primaryText}>{mode === 'signIn' ? 'Sign in' : 'Create account'}</Text>
              )}
            </Pressable>
            <Pressable
              onPress={() => {
                setMode(mode === 'signIn' ? 'signUp' : 'signIn');
                setMessage(null);
              }}
            >
              <Text style={styles.link}>
                {mode === 'signIn' ? 'New here? Create an account' : 'Have an account? Sign in'}
              </Text>
            </Pressable>
          </View>
        ) : (
          <Text style={styles.note}>
            Accounts are not connected yet, so progress stays on this device.
          </Text>
        )}

        <Pressable style={[styles.button, styles.secondary]} onPress={playAsGuest}>
          <Text style={styles.secondaryText}>Play as guest</Text>
        </Pressable>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  container: { flex: 1, justifyContent: 'center', padding: space(6), gap: space(6), maxWidth: 480, width: '100%', alignSelf: 'center' },
  hero: { gap: space(3) },
  title: { color: colors.text, fontSize: 40, fontWeight: '800', letterSpacing: 1 },
  tagline: { color: colors.textMuted, fontSize: 16, lineHeight: 23 },
  form: { gap: space(3) },
  input: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 10,
    color: colors.text,
    paddingHorizontal: space(4),
    paddingVertical: space(3),
    fontSize: 16,
  },
  message: { color: colors.danger, fontSize: 14 },
  button: { borderRadius: 10, paddingVertical: space(3.5), alignItems: 'center' },
  primary: { backgroundColor: colors.accent },
  primaryText: { color: colors.bg, fontSize: 16, fontWeight: '700' },
  secondary: { borderColor: colors.border, borderWidth: 1 },
  secondaryText: { color: colors.text, fontSize: 16, fontWeight: '600' },
  link: { color: colors.accent, textAlign: 'center', fontSize: 14, paddingVertical: space(1) },
  note: { color: colors.textMuted, fontSize: 14, lineHeight: 20 },
});
