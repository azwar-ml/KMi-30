export function externalProvidersDisabled(): boolean {
  return process.env.NS_AFIA_DISABLE_EXTERNAL_PROVIDERS === 'true' ||
    process.env.NS_AFIA_IGNORE_ENV_FILES === 'true';
}
