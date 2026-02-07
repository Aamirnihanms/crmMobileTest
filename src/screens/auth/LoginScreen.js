// Login screen using Tamagui and real backend auth.
// Uses RN TextInput to avoid Android fontSize/TextInput style issues with Tamagui Input.

import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  TextInput,
  Text,
  StyleSheet
} from "react-native";
import { YStack, H2, Paragraph, Button, Card, Spinner } from "tamagui";
import ScreenContainer from "../../components/common/ScreenContainer";
import { useLoginMutation } from "../../hooks/useAuth";
import { colors, spacing, radius } from "../../config/theme";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const loginMutation = useLoginMutation();

  const handleLogin = () => {
    if (!email || !password || loginMutation.isPending) return;
    loginMutation.mutate({ email, password });
  };

  const errorMessage =
    loginMutation.error?.response?.data?.detail ||
    loginMutation.error?.message ||
    null;

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScreenContainer>
        <YStack flex={1} justifyContent="center" alignItems="center">
          <Card
            elevate
            bordered
            width="100%"
            maxWidth={380}
            padding="$5"
            backgroundColor="$backgroundStrong"
          >
            <YStack space="$4">
              <H2 textAlign="center">Luminar CRM</H2>
              <Paragraph textAlign="center" theme="alt" size="$3">
                Sign in with your admin account
              </Paragraph>

              {errorMessage ? (
                <Paragraph color="$red10" size="$2" textAlign="center">
                  {errorMessage}
                </Paragraph>
              ) : null}

              <YStack space="$3">
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Email"
                  placeholderTextColor={colors.textSecondary}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  style={styles.input}
                />
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Password"
                  placeholderTextColor={colors.textSecondary}
                  secureTextEntry
                  style={styles.input}
                />
              </YStack>

              <Button theme="active" onPress={handleLogin}>
                {loginMutation.isPending ? (
                  <>
                    <Spinner size="small" marginRight="$2" />
                    <Text>Signing in...</Text>
                  </>
                ) : (
                  <Text>Login</Text>
                )}
              </Button>
            </YStack>
          </Card>
        </YStack>
      </ScreenContainer>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surface,
    color: colors.textPrimary,
    fontSize: 16
  }
});

