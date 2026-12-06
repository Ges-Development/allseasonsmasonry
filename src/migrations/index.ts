import * as migration_20261206_042612_initial from './20261206_042612_initial';

export const migrations = [
  {
    up: migration_20261206_042612_initial.up,
    down: migration_20261206_042612_initial.down,
    name: '20261206_042612_initial'
  },
];
