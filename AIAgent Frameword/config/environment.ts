const defaultBaseUrl = 'https://opensource-demo.orangehrmlive.com';

export const environment = {
  baseUrl: (process.env.APP_URL ?? defaultBaseUrl).replace(/\/+$/, ''),
  username: process.env.ORANGEHRM_USERNAME,
  password: process.env.ORANGEHRM_PASSWORD,
  logLevel: process.env.LOG_LEVEL ?? 'info'
} as const;

export function getRequiredCredentials(): { username: string; password: string } {
  const { username, password } = environment;
  if (!username || !password) {
    throw new Error(
      'Set ORANGEHRM_USERNAME and ORANGEHRM_PASSWORD in the environment or .env file before running authenticated tests.'
    );
  }

  return { username, password };
}
