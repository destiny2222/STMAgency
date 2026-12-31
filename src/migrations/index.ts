import * as migration_20261231_145947_initial from './20261231_145947_initial';

export const migrations = [
  {
    up: migration_20261231_145947_initial.up,
    down: migration_20261231_145947_initial.down,
    name: '20261231_145947_initial'
  },
];
