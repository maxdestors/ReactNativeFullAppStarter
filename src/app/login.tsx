import { useState } from 'react';
import { KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Card, Form, H2, Input, Label, Paragraph, YStack } from 'tamagui';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  function handleSubmit() {
    setMessage(email && password ? 'Looks good — the form rendered and submitted.' : 'Enter an email and password.');
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <YStack flex={1} bg="$background" justify="center" items="center" p="$4">
          <Card
            width="100%"
            maxW={420}
            p="$5"
            gap="$4"
            borderWidth={1}
            borderColor="$borderColor"
            bg="$backgroundElement"
          >
            <YStack gap="$2">
              <H2 color="$color">Welcome back</H2>
              <Paragraph color="$textSecondary">A basic login screen rendered with Tamagui components.</Paragraph>
            </YStack>

            <Form onSubmit={handleSubmit}>
              <YStack gap="$4">
                <YStack gap="$2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    value={email}
                    onChangeText={setEmail}
                    placeholder="you@example.com"
                    autoCapitalize="none"
                    autoComplete="email"
                    keyboardType="email-address"
                    returnKeyType="next"
                  />
                </YStack>

                <YStack gap="$2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Your password"
                    autoCapitalize="none"
                    autoComplete="current-password"
                    secureTextEntry
                    returnKeyType="done"
                    onSubmitEditing={handleSubmit}
                  />
                </YStack>

                <Form.Trigger asChild>
                  <Button bg="$color" color="$background" pressStyle={{ opacity: 0.8 }}>
                    Sign in
                  </Button>
                </Form.Trigger>

                {message ? (
                  <Paragraph size="$2" color="$textSecondary" text="center">
                    {message}
                  </Paragraph>
                ) : null}
              </YStack>
            </Form>
          </Card>
        </YStack>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
