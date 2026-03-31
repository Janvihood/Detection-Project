const QueryKeys = {
  electricity: 'electricity',
  health: 'health',
  scheme: 'scheme',
  water: 'water',
};

export type QueryKeysType = keyof typeof QueryKeys;

export {QueryKeys};
