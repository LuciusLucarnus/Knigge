import React, { createContext, ReactNode, useContext } from 'react';
import { Platform, Pressable, StyleProp, Text, View, ViewStyle } from 'react-native';
import { Lang, TKey } from './i18n';
import { Palette } from './theme';

type Ctx = {
  lang: Lang;
  colors: Palette;
  scale: number;
  f: (px: number) => number;
  t: (k: TKey) => string;
};

const UICtx = createContext<Ctx | null>(null);
export const UIProvider = UICtx.Provider;

export function useUI(): Ctx {
  const c = useContext(UICtx);
  if (!c) throw new Error('UI context missing');
  return c;
}

export const FONT = Platform.select({
  web: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  default: undefined,
});

// Centered column, max 600 wide so the web version stays readable on a laptop.
export function Screen({ children }: { children: ReactNode }) {
  const { colors } = useUI();
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg, alignItems: 'center' }}>
      <View style={{ flex: 1, width: '100%', maxWidth: 600, paddingHorizontal: 20 }}>{children}</View>
    </View>
  );
}

export function TopBar({ title, onBack, right }: { title: string; onBack?: () => void; right?: ReactNode }) {
  const { colors, f, t } = useUI();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', minHeight: 56, gap: 6, paddingTop: 8, paddingBottom: 4 }}>
      {onBack ? (
        <Pressable
          testID="back"
          accessibilityRole="button"
          accessibilityLabel={t('back')}
          onPress={onBack}
          hitSlop={6}
          style={({ pressed }) => [
            { minWidth: 48, minHeight: 48, alignItems: 'center', justifyContent: 'center', marginLeft: -12, borderRadius: 12 },
            pressed && { opacity: 0.55 },
          ]}
        >
          <Text style={{ color: colors.accent, fontSize: f(32), lineHeight: f(34), fontWeight: '400' }}>‹</Text>
        </Pressable>
      ) : null}
      <Text
        accessibilityRole="header"
        style={{ flex: 1, flexShrink: 1, color: colors.text, fontSize: f(19), fontWeight: '700', letterSpacing: -0.2, lineHeight: f(25) }}
      >
        {title}
      </Text>
      {right}
    </View>
  );
}

type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  testID?: string;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Button({ label, onPress, variant = 'primary', testID, disabled, style }: ButtonProps) {
  const { colors, f } = useUI();
  const bg = variant === 'primary' ? colors.accent : variant === 'danger' ? colors.bad : variant === 'secondary' ? colors.card : 'transparent';
  const fg = variant === 'primary' || variant === 'danger' ? colors.onAccent : variant === 'secondary' ? colors.text : colors.accent;
  const border = variant === 'secondary' ? colors.border : 'transparent';
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        {
          minHeight: 52,
          paddingVertical: 12,
          paddingHorizontal: 20,
          borderRadius: 14,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: bg,
          borderWidth: 1,
          borderColor: border,
        },
        pressed && { opacity: 0.8, transform: [{ scale: 0.98 }] },
        disabled && { opacity: 0.5 },
        style,
      ]}
    >
      <Text style={{ color: fg, fontSize: f(17), fontWeight: '600', textAlign: 'center' }}>{label}</Text>
    </Pressable>
  );
}

export function Card({ children, style, testID }: { children: ReactNode; style?: StyleProp<ViewStyle>; testID?: string }) {
  const { colors } = useUI();
  return (
    <View
      testID={testID}
      style={[
        { backgroundColor: colors.card, borderRadius: 20, padding: 20, borderWidth: 1, borderColor: colors.border },
        style,
      ]}
    >
      {children}
    </View>
  );
}

export function SectionLabel({ children }: { children: string }) {
  const { colors, f } = useUI();
  return (
    <Text
      accessibilityRole="header"
      style={{ color: colors.muted, fontSize: f(13), fontWeight: '600', letterSpacing: 0.6, textTransform: 'uppercase' }}
    >
      {children}
    </Text>
  );
}

// Thin progress line for scenes and the quiz.
export function Progress({ value }: { value: number }) {
  const { colors } = useUI();
  return (
    <View style={{ height: 4, borderRadius: 2, backgroundColor: colors.border, overflow: 'hidden' }}>
      <View style={{ height: 4, width: `${Math.round(Math.min(1, Math.max(0, value)) * 100)}%`, backgroundColor: colors.accent }} />
    </View>
  );
}
