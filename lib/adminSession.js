import 'server-only';
import { createHmac, timingSafeEqual } from 'crypto';

export const SESSION_COOKIE = 'admin_session';
export const SESSION_SECONDS = 60 * 60 * 8;

const MIN_PASSWORD_LENGTH = 12;
const MIN_SECRET_LENGTH = 32;

// Returns null when the settings are missing or too weak, which keeps the admin area closed.
function getConfig() {
  const password = process.env.ADMIN_PASSWORD || '';
  const secret = process.env.ADMIN_SESSION_SECRET || '';
  if (password.length < MIN_PASSWORD_LENGTH || secret.length < MIN_SECRET_LENGTH) return null;
  return { password, secret };
}

export const isAdminConfigured = () => getConfig() !== null;

const hmac = (key, value) => createHmac('sha256', key).update(value).digest();

// The password is part of the key, so changing it signs everyone out.
const sign = ({ password, secret }, expires) =>
  hmac(hmac(secret, password), `admin:${expires}`);

export function checkPassword(input) {
  const config = getConfig();
  if (!config || typeof input !== 'string') return false;
  return timingSafeEqual(hmac(config.secret, input), hmac(config.secret, config.password));
}

export function createSession() {
  const config = getConfig();
  if (!config) throw new Error('Admin login is not configured');
  const expires = Date.now() + SESSION_SECONDS * 1000;
  return `${expires}.${sign(config, expires).toString('hex')}`;
}

export function isValidSession(token) {
  const config = getConfig();
  const match = /^(\d{1,15})\.([0-9a-f]{64})$/.exec(token || '');
  if (!config || !match) return false;
  const expires = Number(match[1]);
  return (
    expires > Date.now() &&
    timingSafeEqual(Buffer.from(match[2], 'hex'), sign(config, expires))
  );
}
