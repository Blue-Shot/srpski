import Feather from '@expo/vector-icons/Feather';
import type { ComponentProps } from 'react';
import { Platform, Pressable, StyleSheet, Text, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import { say } from './lib/speech';
import { useStore } from './lib/store';

// Same palette as the Breached launcher and site.
export const C = {
  bg: '#060709',
  panel: '#0f1217',
  card: '#151920',
  line: 'rgba(255,255,255,0.1)',
  lineSoft: 'rgba(255,255,255,0.06)',
  text: '#f2f4f8',
  dim: '#a1a8b6',
  muted: '#7c8496',
  brand: '#377bff',
  blue: '#7aa8ff',
  red: '#ff6b70',
  good: '#34d399',
  orange: '#f0a33a',
  goodBg: 'rgba(52,211,153,0.08)',
  badBg: 'rgba(255,107,112,0.08)',
};

const mono = Platform.select({ ios: 'Menlo', android: 'monospace', default: 'ui-monospace, Consolas, monospace' });

export type IconName = ComponentProps<typeof Feather>['name'];
export const Icon = ({ name, size = 18, color = C.dim }: { name: IconName; size?: number; color?: string }) => (
  <Feather name={name} size={size} color={color} />
);

export const Eyebrow = ({ children, style }: { children: string; style?: StyleProp<TextStyle> }) => (
  <Text style={[ui.eyebrow, style]}>{children.toUpperCase()}</Text>
);

// Serbian text in the picked script, with the Latin helper line under Cyrillic if it is on.
export function Sr({ t, style }: { t: string; style?: StyleProp<TextStyle> }) {
  const s = useStore();
  const align = StyleSheet.flatten(style)?.textAlign;
  return (
    <View>
      <Text style={style}>{s.sr(t)}</Text>
      {s.script === 'cyr' && s.helper && <Text style={[ui.helper, { textAlign: align }]}>{t}</Text>}
    </View>
  );
}

export function Button({ label, onPress, kind = 'main', icon, style, disabled }: {
  label: string; onPress: () => void; kind?: 'main' | 'soft'; icon?: IconName; style?: StyleProp<ViewStyle>; disabled?: boolean;
}) {
  const color = kind === 'main' ? C.bg : C.text;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [ui.btn, kind === 'soft' && ui.btnSoft, disabled && { opacity: 0.35 }, pressed && { opacity: 0.75 }, style]}
    >
      {icon && <Icon name={icon} size={17} color={color} />}
      <Text style={[ui.btnText, { color }]}>{label}</Text>
    </Pressable>
  );
}

export function AudioButtons({ text }: { text: string }) {
  return (
    <View style={[ui.row, { justifyContent: 'center' }]}>
      <Button kind="soft" icon="volume-2" label="Play" onPress={() => say(text)} />
      <Button kind="soft" icon="volume-1" label="Slow" onPress={() => say(text, true)} />
    </View>
  );
}

export function Bar({ value, style }: { value: number; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[ui.bar, style]}>
      <View style={[ui.barFill, { width: `${Math.round(Math.min(1, value) * 100)}%` }]} />
    </View>
  );
}

// Pill switch like the launcher's tabs: the picked option is white.
export function Pills<T extends string>({ options, value, onChange }: { options: [T, string][]; value: T; onChange: (v: T) => void }) {
  return (
    <View style={ui.pills}>
      {options.map(([v, label]) => (
        <Pressable key={v} onPress={() => onChange(v)} style={[ui.pill, v === value && ui.pillOn]}>
          <Text style={[ui.pillText, v === value && { color: C.bg }]}>{label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

// A tappable row inside a panel: title, optional subtitle and progress, icon on the right.
export function Row({ title, sub, icon, iconColor, progress, onPress, disabled, last }: {
  title: string; sub?: string; icon: IconName; iconColor?: string; progress?: number; onPress?: () => void; disabled?: boolean; last?: boolean;
}) {
  return (
    <Pressable onPress={onPress} disabled={disabled}
      style={({ pressed }) => [ui.rowItem, !last && ui.rowLine, disabled && { opacity: 0.4 }, pressed && { backgroundColor: C.card }]}>
      <View style={{ flex: 1, gap: 4 }}>
        <Text style={ui.rowTitle}>{title}</Text>
        {!!sub && <Text style={ui.dim}>{sub}</Text>}
        {progress !== undefined && <Bar value={progress} style={{ marginTop: 6 }} />}
      </View>
      <Icon name={icon} color={iconColor} />
    </Pressable>
  );
}

export const ui = StyleSheet.create({
  screen: { padding: 16, gap: 14, paddingBottom: 48 },
  card: { backgroundColor: C.panel, borderRadius: 20, padding: 16, gap: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' },
  list: { backgroundColor: C.panel, borderRadius: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)', overflow: 'hidden' },
  eyebrow: { fontFamily: mono, fontSize: 12, letterSpacing: 1, color: C.muted },
  h1: { fontSize: 26, fontWeight: '700', color: C.text },
  h2: { fontSize: 18, fontWeight: '600', color: C.text },
  body: { fontSize: 16, color: C.text, lineHeight: 24 },
  dim: { fontSize: 14, color: C.dim, lineHeight: 20 },
  big: { fontSize: 34, fontWeight: '600', color: C.text, textAlign: 'center' },
  helper: { fontSize: 13, color: C.muted },
  row: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },
  btn: {
    flexDirection: 'row', gap: 8, justifyContent: 'center', alignItems: 'center',
    backgroundColor: C.text, paddingVertical: 14, paddingHorizontal: 18, borderRadius: 12,
    boxShadow: '0 4px 20px rgba(55,123,255,0.35)',
  },
  btnSoft: { backgroundColor: 'rgba(255,255,255,0.06)', borderWidth: 1, borderColor: C.line, boxShadow: 'none', paddingVertical: 11 },
  btnText: { fontSize: 16, fontWeight: '600' },
  option: { backgroundColor: C.card, borderWidth: 1, borderColor: C.line, borderRadius: 14, padding: 16 },
  optionText: { fontSize: 17, color: C.text },
  bar: { height: 5, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 3, overflow: 'hidden' },
  barFill: { height: 5, borderRadius: 3, backgroundColor: C.brand, boxShadow: '0 0 8px rgba(55,123,255,0.6)' },
  pills: { flexDirection: 'row', alignSelf: 'flex-start', borderRadius: 999, borderWidth: 1, borderColor: C.line, backgroundColor: 'rgba(255,255,255,0.03)', padding: 4 },
  pill: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 999 },
  pillOn: { backgroundColor: C.text, boxShadow: '0 4px 20px rgba(55,123,255,0.35)' },
  pillText: { fontSize: 15, fontWeight: '600', color: C.dim },
  rowItem: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, paddingHorizontal: 16 },
  rowLine: { borderBottomWidth: 1, borderBottomColor: C.lineSoft },
  rowTitle: { fontSize: 16, fontWeight: '600', color: C.text },
});
