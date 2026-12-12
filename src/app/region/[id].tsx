import { Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import type { ReactNode } from 'react';
import type { Concept } from '../../content/types';
import { useContent } from '../../lib/content';
import { colors, space } from '../../theme';

export default function RegionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { unitById, realmById, conceptById, concepts } = useContent();
  const unit = unitById.get(id);

  if (!unit) {
    return (
      <View style={styles.missing}>
        <Stack.Screen options={{ title: 'Unknown region' }} />
        <Text style={styles.body}>This region is not on the map.</Text>
      </View>
    );
  }

  const realm = realmById.get(unit.realmId);
  const color = realm?.color ?? colors.accent;
  const open = unit.status === 'open';
  const own = concepts.filter((c) => c.unitId === unit.id).sort((a, b) => a.sort - b.sort);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: unit.regionName }} />

      <View style={styles.hero}>
        <Text style={[styles.kicker, { color }]}>
          REGION {unit.number} · {realm?.name.toUpperCase()}
        </Text>
        <Text style={styles.title}>{unit.regionName}</Text>
        <Text style={styles.body}>{unit.name}</Text>
        <View style={[styles.badge, { borderColor: open ? color : colors.border }]}>
          <Text style={[styles.badgeText, { color: open ? color : colors.textMuted }]}>
            {open ? 'Portal open' : 'Sealed · Master Orvel is not strong enough yet'}
          </Text>
        </View>
      </View>

      <Card title="What is broken" accent={colors.glitch}>
        <Text style={styles.body}>{unit.brokenLaw}</Text>
      </Card>

      <Card title={`Boss: ${unit.boss}`} accent={color}>
        <Text style={styles.label}>Traps to watch for</Text>
        {unit.traps.map((t) => (
          <Text key={t} style={styles.body}>
            •  {t}
          </Text>
        ))}
        <Text style={[styles.label, { marginTop: space(3) }]}>Power earned</Text>
        <Text style={[styles.body, { color, fontWeight: '700' }]}>{unit.power}</Text>
      </Card>

      {open && (
        <Card title={`Concepts in the Lawhouse (${own.length})`} accent={color}>
          <Text style={styles.hint}>
            Each concept lists what to know first. Links to other regions are how Master Orvel sends you
            back to revise.
          </Text>
          {own.map((c, i) => (
            <ConceptRow key={c.id} concept={c} index={i + 1} unitId={unit.id} conceptById={conceptById} color={color} />
          ))}
          <Text style={[styles.hint, { marginTop: space(2) }]}>Lawhouse lessons open soon.</Text>
        </Card>
      )}
    </ScrollView>
  );
}

function Card({ title, accent, children }: { title: string; accent: string; children: ReactNode }) {
  return (
    <View style={[styles.card, { borderLeftColor: accent }]}>
      <Text style={styles.cardTitle}>{title}</Text>
      {children}
    </View>
  );
}

function ConceptRow({
  concept,
  index,
  unitId,
  conceptById,
  color,
}: {
  concept: Concept;
  index: number;
  unitId: string;
  conceptById: Map<string, Concept>;
  color: string;
}) {
  const { unitById } = useContent();
  return (
    <View style={styles.concept}>
      <View style={styles.conceptHead}>
        <Text style={[styles.conceptIndex, { color }]}>{index}</Text>
        <Text style={styles.conceptTitle}>{concept.title}</Text>
      </View>
      <Text style={styles.conceptSummary}>{concept.summary}</Text>
      {concept.formula && <Text style={styles.formula}>{concept.formula}</Text>}
      {concept.prerequisites.length > 0 && (
        <View style={styles.chips}>
          <Text style={styles.needs}>Needs</Text>
          {concept.prerequisites.map((pid) => {
            const p = conceptById.get(pid);
            const crossUnit = p && p.unitId !== unitId;
            return (
              <View key={pid} style={[styles.chip, crossUnit && styles.chipCross]}>
                <Text style={[styles.chipText, crossUnit && { color: colors.accent }]}>
                  {p?.title ?? pid}
                  {crossUnit ? ` · ${unitById.get(p.unitId)?.name ?? p.unitId}` : ''}
                </Text>
              </View>
            );
          })}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: space(5), gap: space(4), maxWidth: 640, width: '100%', alignSelf: 'center' },
  missing: { flex: 1, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' },
  hero: { gap: space(1.5), marginBottom: space(1) },
  kicker: { fontSize: 12, fontWeight: '700', letterSpacing: 1.5 },
  title: { color: colors.text, fontSize: 30, fontWeight: '800' },
  badge: { alignSelf: 'flex-start', borderWidth: 1, borderRadius: 999, paddingHorizontal: space(3), paddingVertical: space(1), marginTop: space(2) },
  badgeText: { fontSize: 12, fontWeight: '700' },
  card: { backgroundColor: colors.surface, borderRadius: 12, borderLeftWidth: 3, padding: space(4), gap: space(1.5) },
  cardTitle: { color: colors.text, fontSize: 17, fontWeight: '700', marginBottom: space(1) },
  label: { color: colors.textMuted, fontSize: 12, fontWeight: '700', letterSpacing: 1, textTransform: 'uppercase' },
  body: { color: colors.text, fontSize: 15, lineHeight: 22 },
  hint: { color: colors.textMuted, fontSize: 13, lineHeight: 19 },
  concept: { borderTopColor: colors.border, borderTopWidth: StyleSheet.hairlineWidth, paddingTop: space(3), marginTop: space(2), gap: space(1.5) },
  conceptHead: { flexDirection: 'row', gap: space(2), alignItems: 'baseline' },
  conceptIndex: { fontSize: 14, fontWeight: '800', width: 20 },
  conceptTitle: { color: colors.text, fontSize: 15, fontWeight: '700', flex: 1 },
  conceptSummary: { color: colors.textMuted, fontSize: 14, lineHeight: 20, marginLeft: 28 },
  formula: {
    color: colors.text,
    fontFamily: 'monospace',
    fontSize: 13,
    backgroundColor: colors.surfaceRaised,
    borderRadius: 6,
    paddingHorizontal: space(2.5),
    paddingVertical: space(1.5),
    marginLeft: 28,
    alignSelf: 'flex-start',
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space(1.5), marginLeft: 28, alignItems: 'center' },
  needs: { color: colors.textMuted, fontSize: 12 },
  chip: { backgroundColor: colors.surfaceRaised, borderRadius: 999, paddingHorizontal: space(2.5), paddingVertical: space(1) },
  chipCross: { borderColor: colors.accent, borderWidth: 1, backgroundColor: 'transparent' },
  chipText: { color: colors.text, fontSize: 12 },
});
