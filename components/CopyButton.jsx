import React, { useState } from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import * as Haptics from 'expo-haptics';
import Ionicons from '@expo/vector-icons/Ionicons';
import Toast from 'react-native-toast-message';
import { useTheme } from '@/hooks/useTheme';

export default function CopyButton({ text, label = 'Detail', size = 18, color, style }) {
  const { theme } = useTheme();
  const [copied, setCopied] = useState(false);

  const isInvalid =
    !text ||
    text === 'N/A' ||
    text === 'No ID' ||
    text === 'No Code' ||
    text === '...' ||
    text === 'Loading...';

  if (isInvalid) return null;

  const handleCopy = async () => {
    try {
      await Clipboard.setStringAsync(String(text).trim());
      await Haptics.selectionAsync();
      setCopied(true);

      Toast.show({
        position: 'top',
        topOffset: 50,
        type: 'success',
        text1: 'Copied to Clipboard!',
        text2: `${label}: ${String(text).trim()}`,
        props: {
          borderColor: theme.success,
          bg: theme.card,
          text1Color: theme.success,
          text2Color: theme.secondary,
        },
      });

      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      Toast.show({
        position: 'top',
        topOffset: 50,
        type: 'success',
        text1: 'Copy Failed!',
        text2: 'Could not copy to clipboard.',
        props: {
          borderColor: theme.error,
          bg: theme.card,
          text1Color: theme.error,
          text2Color: theme.secondary,
        },
      });
    }
  };

  return (
    <TouchableOpacity
      onPress={handleCopy}
      activeOpacity={0.6}
      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      accessibilityRole="button"
      accessibilityLabel={`Copy ${label}`}
      accessibilityHint={`Copies ${text} to clipboard`}
      style={[styles.copyBtn, style]}
    >
      <Ionicons
        name={copied ? 'checkmark-outline' : 'copy-outline'}
        size={size}
        color={copied ? theme.success : (color || theme.secondary)}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  copyBtn: {
    padding: 6,
    marginLeft: 6,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
