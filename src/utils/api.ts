import type { PublicBootstrapData } from '../types';

export async function fetchPublicBootstrap(): Promise<PublicBootstrapData> {
  const res = await fetch('/api/public/bootstrap');
  if (!res.ok) {
    throw new Error('Unable to load salon information.');
  }
  return (await res.json()) as PublicBootstrapData;
}
