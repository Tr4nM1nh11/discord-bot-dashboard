import { NextApiRequest, NextApiResponse } from 'next';
import { CLIENT_ID } from '@/utils/auth/server';

// Link mời bot dùng BOT_CLIENT_ID (chỉ đọc được ở phía server)
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const params = new URLSearchParams({
    client_id: CLIENT_ID || '1368822772968718346',
    permissions: '8',
    scope: 'bot',
  });

  res.redirect(302, `https://discord.com/api/oauth2/authorize?${params.toString()}`);
}
