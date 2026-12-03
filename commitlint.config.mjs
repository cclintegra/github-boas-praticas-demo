// Valida o título do PR, que vira o commit na main (merge por squash)
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'scope-enum': [2, 'always', ['financeiro', 'relatorios', 'auth', 'infra', 'deps']],
    'subject-case': [2, 'always', 'lower-case'],
  },
};
