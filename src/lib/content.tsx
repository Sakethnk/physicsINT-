import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { CONCEPTS } from '../content/concepts';
import type { Concept, Realm, RealmId, RegionStatus, Unit } from '../content/types';
import { REALMS, UNITS } from '../content/units';
import { supabase } from './supabase';

export type Content = {
  realms: Realm[];
  units: Unit[];
  concepts: Concept[];
  /** 'bundled' until the database answers, then 'database'. */
  source: 'bundled' | 'database';
};

const BUNDLED: Content = { realms: REALMS, units: UNITS, concepts: CONCEPTS, source: 'bundled' };

/** Loads content from Supabase; returns null if the database is unreachable or empty. */
async function fetchContent(): Promise<Content | null> {
  if (!supabase) return null;
  const [realms, units, concepts, links] = await Promise.all([
    supabase.from('realms').select('id, name, color, sort').order('sort'),
    supabase
      .from('units')
      .select('id, number, realm_id, name, region_name, broken_law, boss, traps, power, status')
      .order('number'),
    supabase.from('concepts').select('id, unit_id, title, summary, formula, sort').order('sort'),
    supabase.from('concept_prerequisites').select('concept_id, prerequisite_id'),
  ]);
  if (realms.error || units.error || concepts.error || links.error) return null;
  if (!units.data.length) return null;

  const prereqs = new Map<string, string[]>();
  for (const l of links.data) {
    prereqs.set(l.concept_id, [...(prereqs.get(l.concept_id) ?? []), l.prerequisite_id]);
  }
  return {
    source: 'database',
    realms: realms.data.map((r) => ({ id: r.id as RealmId, name: r.name, color: r.color, sort: r.sort })),
    units: units.data.map((u) => ({
      id: u.id,
      number: u.number,
      realmId: u.realm_id as RealmId,
      name: u.name,
      regionName: u.region_name,
      brokenLaw: u.broken_law,
      boss: u.boss,
      traps: u.traps,
      power: u.power,
      status: u.status as RegionStatus,
    })),
    concepts: concepts.data.map((c) => ({
      id: c.id,
      unitId: c.unit_id,
      title: c.title,
      summary: c.summary,
      formula: c.formula,
      sort: c.sort,
      prerequisites: prereqs.get(c.id) ?? [],
    })),
  };
}

const ContentContext = createContext<Content>(BUNDLED);

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<Content>(BUNDLED);

  useEffect(() => {
    let active = true;
    fetchContent()
      .then((c) => {
        if (active && c) setContent(c);
      })
      .catch(() => {
        // Offline or misconfigured: keep the bundled copy.
      });
    return () => {
      active = false;
    };
  }, []);

  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>;
}

export function useContent() {
  const content = useContext(ContentContext);
  return useMemo(() => {
    const realmById = new Map(content.realms.map((r) => [r.id, r]));
    const unitById = new Map(content.units.map((u) => [u.id, u]));
    const conceptById = new Map(content.concepts.map((c) => [c.id, c]));
    return { ...content, realmById, unitById, conceptById };
  }, [content]);
}
