import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WorldMap } from '../components/WorldMap';
import { useAuth } from '../lib/auth';
import { useContent } from '../lib/content';
import { colors, space } from '../theme';

const MAX_WIDTH = 520;

export default function MapScreen() {
  const { player, signOut } = useAuth();
  const { realms, units } = useContent();
  const { width } = useWindowDimensions();
  const mapWidth = Math.min(width, MAX_WIDTH);
  const open = units.filter((u) => u.status === 'open').length;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.topBar}>
        <View>
          <Text style={styles.title}>PhysicsINT</Text>
          <Text style={styles.subtitle}>
            {player?.kind === 'account' ? (player.email ?? 'Signed in') : 'Guest · progress stays on this phone'}
          </Text>
        </View>
        <Pressable onPress={signOut} hitSlop={8}>
          <Text style={styles.signOut}>Sign out</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>The dimension is breaking</Text>
          <Text style={styles.bannerBody}>
            Traitor scientists have rewritten the laws in all {units.length} regions. Master Orvel can open
            the way to {open === 1 ? 'one region' : `${open} regions`} so far. Restore it, Arin.
          </Text>
        </View>
        <View style={{ alignSelf: 'center' }}>
          <WorldMap
            realms={realms}
            units={units}
            width={mapWidth}
            onSelect={(u) => router.push({ pathname: '/region/[id]', params: { id: u.id } })}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: space(5),
    paddingVertical: space(3),
    borderBottomColor: colors.border,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  title: { color: colors.text, fontSize: 22, fontWeight: '800', letterSpacing: 0.5 },
  subtitle: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  signOut: { color: colors.accent, fontSize: 14, fontWeight: '600' },
  scroll: { paddingBottom: space(10) },
  banner: {
    margin: space(5),
    marginBottom: 0,
    padding: space(4),
    borderRadius: 12,
    backgroundColor: colors.surface,
    borderColor: colors.glitch,
    borderLeftWidth: 3,
    gap: space(1.5),
    maxWidth: MAX_WIDTH - space(10),
    alignSelf: 'center',
  },
  bannerTitle: { color: colors.text, fontSize: 16, fontWeight: '700' },
  bannerBody: { color: colors.textMuted, fontSize: 14, lineHeight: 20 },
});
