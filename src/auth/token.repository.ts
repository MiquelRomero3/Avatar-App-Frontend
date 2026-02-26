// src/auth/token.repository.ts
import { pool } from '../db';

export const TokenRepository = {
  async add(token: string, expiresInSeconds: number) {
    await pool.query(
      `INSERT INTO blacklisted_tokens (token, expires_at) VALUES ($1, NOW() + INTERVAL '${expiresInSeconds} seconds')`,
      [token]
    );
  },

  async isBlacklisted(token: string): Promise<boolean> {
    const result = await pool.query(
      `SELECT 1 FROM blacklisted_tokens WHERE token=$1 AND expires_at > NOW() LIMIT 1`,
      [token]
    );
    return (result.rowCount ?? 0) > 0;
  },
};
