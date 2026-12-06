import * as migration_20261206_042612_initial from './20261206_042612_initial';
import * as migration_20261206_045723_posts_published_flag from './20261206_045723_posts_published_flag';

export const migrations = [
  {
    up: migration_20261206_042612_initial.up,
    down: migration_20261206_042612_initial.down,
    name: '20261206_042612_initial',
  },
  {
    up: migration_20261206_045723_posts_published_flag.up,
    down: migration_20261206_045723_posts_published_flag.down,
    name: '20261206_045723_posts_published_flag'
  },
];
