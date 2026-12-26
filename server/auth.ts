import { createHmac, timingSafeEqual } from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';

const COOKIE = 'admin_session';
const SESSION_MS = 7 * 24 * 60 * 60 * 1000;

const hmac = (key: string, value: string) => createHmac('sha256', key).update(value).digest('hex');
const same = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

/** Allows `max` calls per key in each window. Kept in memory: enough for a single server. */
export function rateLimiter(max: number, windowMs: number) {
  const hits = new Map<string, { count: number; resetAt: number }>();
  return (key: string) => {
    const now = Date.now();
    if (hits.size > 5000) for (const [k, hit] of hits) if (hit.resetAt < now) hits.delete(k);
    const hit = hits.get(key);
    if (!hit || hit.resetAt < now) {
      hits.set(key, { count: 1, resetAt: now + windowMs });
      return true;
    }
    return ++hit.count <= max;
  };
}

export function createAuth(password: string, secret: string) {
  // Tying the key to the password signs everyone out when the password changes.
  const key = hmac(secret, password);
  const allowLogin = rateLimiter(10, 15 * 60 * 1000);

  const signedIn = (req: Request) => {
    const value = req.headers.cookie?.split(/;\s*/).find((c) => c.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1) ?? '';
    const [expires, signature = ''] = value.split('.');
    return !!password && same(signature, hmac(key, expires)) && Number(expires) > Date.now();
  };

  return {
    signedIn,
    requireAdmin(req: Request, res: Response, next: NextFunction) {
      if (signedIn(req)) next();
      else res.status(401).json({ error: 'Please sign in.' });
    },
    login(req: Request, res: Response) {
      if (!password) return void res.status(503).json({ error: 'Set ADMIN_PASSWORD on the server to turn on this page.' });
      if (!allowLogin(req.ip ?? '')) return void res.status(429).json({ error: 'Too many attempts. Try again in 15 minutes.' });
      const given = typeof req.body?.password === 'string' ? req.body.password : '';
      if (!same(hmac(key, given), hmac(key, password))) return void res.status(401).json({ error: 'Wrong password.' });
      const expires = String(Date.now() + SESSION_MS);
      res.cookie(COOKIE, `${expires}.${hmac(key, expires)}`, { httpOnly: true, sameSite: 'strict', secure: req.secure, maxAge: SESSION_MS, path: '/' });
      res.json({ ok: true });
    },
    logout(_req: Request, res: Response) {
      res.clearCookie(COOKIE, { path: '/' });
      res.json({ ok: true });
    },
  };
}
