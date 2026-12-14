import 'server-only';
import config from '@payload-config';
import { getPayload } from 'payload';

export const isCmsConfigured = Boolean(process.env.DATABASE_URL);

export async function getCms() {
  return isCmsConfigured ? getPayload({ config }) : null;
}
