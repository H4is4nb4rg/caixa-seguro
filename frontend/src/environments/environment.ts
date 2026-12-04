// O endereço da API vem de public/config.js (carregado antes da aplicação),
// o que permite trocar o servidor sem recompilar o front-end.
const configurado = (globalThis as { CAIXA_SEGURO_API_URL?: string }).CAIXA_SEGURO_API_URL;

export const environment = {
  apiUrl: (configurado || 'http://localhost:8000').replace(/\/$/, ''),
};
