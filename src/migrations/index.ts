import * as migration_20261224_045743_initial from './20261224_045743_initial';

export const migrations = [
  {
    up: migration_20261224_045743_initial.up,
    down: migration_20261224_045743_initial.down,
    name: '20261224_045743_initial'
  },
];
