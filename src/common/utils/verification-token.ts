import * as crypto from 'crypto';

export const generateVerificationCode = (): string => {
  return crypto.randomInt(100000, 999999).toString();
};

export const generateVerificationToken = (): string => {
  return crypto.randomBytes(32).toString('hex');
};
