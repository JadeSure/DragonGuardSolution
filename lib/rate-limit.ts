import { NextRequest } from 'next/server';

interface RateLimitStore {
  [key: string]: {
    count: number;
    resetTime: number;
  };
}

const store: RateLimitStore = {};

export function getRealIP(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  const realIP = request.headers.get('x-real-ip');
  
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  
  if (realIP) {
    return realIP.trim();
  }
  
  return request.ip || 'unknown';
}

export function rateLimit(
  ip: string,
  limit: number = 10,
  windowMs: number = 10 * 60 * 1000 // 10 minutes
): { success: boolean; remaining: number; resetTime: number } {
  const now = Date.now();
  const windowStart = now - windowMs;
  
  // Clean up old entries
  Object.keys(store).forEach(key => {
    if (store[key].resetTime < windowStart) {
      delete store[key];
    }
  });
  
  const key = `${ip}:${Math.floor(now / windowMs)}`;
  
  if (!store[key]) {
    store[key] = {
      count: 0,
      resetTime: now + windowMs,
    };
  }
  
  store[key].count++;
  
  return {
    success: store[key].count <= limit,
    remaining: Math.max(0, limit - store[key].count),
    resetTime: store[key].resetTime,
  };
}