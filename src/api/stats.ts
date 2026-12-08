import { useEffect, useState } from 'react';
import { config } from '@/config/common';

export type BotStats = {
  status: 'checking' | 'online' | 'offline';
  servers?: number;
  members?: number;
};

const API_URL = (config.apiUrl ?? 'https://discordbotpy-1.onrender.com').replace(/\/+$/, '');

function toCount(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : undefined;
}

/**
 * Gọi /stats; nếu chưa có endpoint hoặc bị chặn CORS thì chỉ kiểm tra server có phản hồi.
 * Mọi lỗi đều được bắt, không làm hỏng trang.
 */
export function useBotStats(): BotStats {
  const [stats, setStats] = useState<BotStats>({ status: 'checking' });

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    // Render gói free có thể mất gần 1 phút để "thức dậy"
    const timer = setTimeout(() => controller.abort(), 60000);

    async function load() {
      try {
        const res = await fetch(`${API_URL}/stats`, {
          signal: controller.signal,
          cache: 'no-store',
        });
        // /stats trả 503 khi bot chưa kết nối Discord
        if (res.status === 503) {
          if (active) setStats({ status: 'offline' });
          return;
        }
        if (!res.ok) throw new Error('stats unavailable');
        const data = await res.json();

        if (active) {
          setStats({
            status: 'online',
            servers: toCount(data?.servers),
            members: toCount(data?.members),
          });
        }
      } catch {
        try {
          await fetch(API_URL, { mode: 'no-cors', signal: controller.signal });
          if (active) setStats({ status: 'online' });
        } catch {
          if (active) setStats({ status: 'offline' });
        }
      } finally {
        clearTimeout(timer);
      }
    }

    load();

    return () => {
      active = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, []);

  return stats;
}
