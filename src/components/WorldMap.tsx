import { useEffect, useMemo, useRef } from 'react';
import { Animated, Easing, Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import type { Realm, Unit } from '../content/types';
import { colors } from '../theme';

const NODE = 56;
const ROW = 104;
const HEADER = 64;
const TOP = 24;

type Placed = { unit: Unit; realm: Realm; x: number; y: number };
type Header = { realm: Realm; y: number };

/** Lays the units out on a winding path, realm by realm. */
function layout(realms: Realm[], units: Unit[], width: number) {
  const placed: Placed[] = [];
  const headers: Header[] = [];
  const amp = width * 0.27;
  let y = TOP;
  let i = 0;
  for (const realm of [...realms].sort((a, b) => a.sort - b.sort)) {
    const members = units.filter((u) => u.realmId === realm.id).sort((a, b) => a.number - b.number);
    if (!members.length) continue;
    headers.push({ realm, y });
    y += HEADER;
    for (const unit of members) {
      placed.push({ unit, realm, x: width / 2 + amp * Math.sin(i * 1.25), y: y + NODE / 2 });
      y += ROW;
      i++;
    }
  }
  return { placed, headers, height: y + TOP };
}

function segment(a: Placed, b: Placed) {
  const mid = (b.y - a.y) / 2;
  return `M ${a.x} ${a.y} C ${a.x} ${a.y + mid}, ${b.x} ${b.y - mid}, ${b.x} ${b.y}`;
}

type Props = { realms: Realm[]; units: Unit[]; width: number; onSelect: (unit: Unit) => void };

export function WorldMap({ realms, units, width, onSelect }: Props) {
  const { placed, headers, height } = useMemo(() => layout(realms, units, width), [realms, units, width]);

  // One pulse for open regions and one flicker for broken ones, shared by every node.
  const pulse = useRef(new Animated.Value(0)).current;
  const flicker = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    const p = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 1400, easing: Easing.out(Easing.quad), useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0, duration: 0, useNativeDriver: true }),
      ]),
    );
    const f = Animated.loop(
      Animated.sequence([
        Animated.delay(1800),
        Animated.timing(flicker, { toValue: 0.35, duration: 60, useNativeDriver: true }),
        Animated.timing(flicker, { toValue: 1, duration: 60, useNativeDriver: true }),
        Animated.timing(flicker, { toValue: 0.55, duration: 40, useNativeDriver: true }),
        Animated.timing(flicker, { toValue: 1, duration: 90, useNativeDriver: true }),
      ]),
    );
    p.start();
    f.start();
    return () => {
      p.stop();
      f.stop();
    };
  }, [pulse, flicker]);

  return (
    <View style={{ width, height }}>
      <Svg width={width} height={height} style={StyleSheet.absoluteFill}>
        {placed.slice(1).map((b, k) => {
          const a = placed[k];
          const open = a.unit.status === 'open' || b.unit.status === 'open';
          return (
            <Path
              key={b.unit.id}
              d={segment(a, b)}
              stroke={b.realm.color}
              strokeOpacity={open ? 0.7 : 0.25}
              strokeWidth={open ? 3 : 2}
              strokeDasharray={open ? undefined : '6 8'}
              fill="none"
            />
          );
        })}
      </Svg>

      {headers.map(({ realm, y }) => (
        <View key={realm.id} style={[styles.header, { top: y }]}>
          <View style={[styles.headerRule, { backgroundColor: realm.color }]} />
          <Text style={[styles.headerText, { color: realm.color }]}>{realm.name.toUpperCase()}</Text>
          <View style={[styles.headerRule, { backgroundColor: realm.color }]} />
        </View>
      ))}

      {placed.map(({ unit, realm, x, y }) => {
        const open = unit.status === 'open';
        const labelLeft = x > width / 2;
        const labelWidth = Math.min(200, (labelLeft ? x : width - x) - NODE / 2 - 20);
        return (
          <View key={unit.id} style={[styles.nodeWrap, { left: x - NODE / 2, top: y - NODE / 2 }]}>
            {open && (
              <Animated.View
                pointerEvents="none"
                style={[
                  styles.ring,
                  {
                    borderColor: realm.color,
                    opacity: pulse.interpolate({ inputRange: [0, 1], outputRange: [0.8, 0] }),
                    transform: [{ scale: pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.7] }) }],
                  },
                ]}
              />
            )}
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`${unit.regionName}, ${unit.name}, ${open ? 'open' : 'sealed'}`}
              onPress={() => onSelect(unit)}
            >
              <Animated.View
                style={[
                  styles.node,
                  open
                    ? { backgroundColor: realm.color, borderColor: realm.color }
                    : { borderColor: realm.color, borderStyle: 'dashed', opacity: flicker },
                ]}
              >
                <Text style={[styles.nodeNumber, { color: open ? colors.bg : realm.color }]}>{unit.number}</Text>
              </Animated.View>
            </Pressable>
            <Pressable
              onPress={() => onSelect(unit)}
              style={[
                styles.label,
                { width: labelWidth },
                labelLeft ? { right: NODE + 12, alignItems: 'flex-end' } : { left: NODE + 12 },
              ]}
            >
              <Text style={[styles.regionName, !open && styles.dim]} numberOfLines={2}>
                {unit.regionName}
              </Text>
              <Text style={styles.unitName} numberOfLines={2}>
                {open ? unit.name : `${unit.name} · sealed`}
              </Text>
            </Pressable>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { position: 'absolute', left: 16, right: 16, height: HEADER - 16, flexDirection: 'row', alignItems: 'center', gap: 10 },
  headerRule: { flex: 1, height: 1, opacity: 0.35 },
  headerText: { fontSize: 12, fontWeight: '700', letterSpacing: 2 },
  nodeWrap: { position: 'absolute', width: NODE, height: NODE },
  ring: { position: 'absolute', width: NODE, height: NODE, borderRadius: NODE / 2, borderWidth: 2 },
  node: {
    width: NODE,
    height: NODE,
    borderRadius: NODE / 2,
    borderWidth: 2,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nodeNumber: { fontSize: 18, fontWeight: '800' },
  label: { position: 'absolute', top: 2 },
  regionName: { color: colors.text, fontSize: 15, fontWeight: '700' },
  unitName: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  dim: { color: '#B9BED6' },
});
