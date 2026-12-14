export const env = {
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL?.trim() || '',
  wsUrl: process.env.NEXT_PUBLIC_WS_URL?.trim() || '',
  useMockData: process.env.NEXT_PUBLIC_USE_MOCK_DATA !== 'false',
  appName: process.env.NEXT_PUBLIC_APP_NAME?.trim() || 'Qrevo',
} as const;

export function isBackendConnected(): boolean {
  return Boolean(env.apiBaseUrl) && !env.useMockData;
}
