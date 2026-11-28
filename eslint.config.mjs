import firebaseRulesPlugin from '@firebase/eslint-plugin-security-rules';

export default [
  {
    ignores: [
      'dist/**/*',
      'sidd_demo24_one_mascot_v21/dist/**/*',
      'node_modules/**/*',
      'sidd_demo24_one_mascot_v21/node_modules/**/*',
    ],
  },
  firebaseRulesPlugin.configs['flat/recommended'],
];
