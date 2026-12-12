export type RealmId = 'mechanics' | 'matter-heat' | 'waves' | 'electromagnetism' | 'light-modern' | 'proving';

export type Realm = {
  id: RealmId;
  name: string;
  color: string;
  sort: number;
};

/** 'open' regions are playable; 'sealed' regions are shown on the map but not built yet. */
export type RegionStatus = 'open' | 'sealed';

export type Unit = {
  id: string;
  number: number;
  realmId: RealmId;
  /** Official JEE Main syllabus unit name. */
  name: string;
  regionName: string;
  brokenLaw: string;
  boss: string;
  /** Common JEE traps the boss sets on purpose. */
  traps: string[];
  power: string;
  status: RegionStatus;
};

export type Concept = {
  id: string;
  unitId: string;
  title: string;
  summary: string;
  formula: string | null;
  sort: number;
  /** Concepts that should be understood first. May belong to other units. */
  prerequisites: string[];
};
