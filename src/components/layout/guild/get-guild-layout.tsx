import { ReactNode } from 'react';
import AppLayout from '../app';
import { GuildSubNav } from './guild-subnav';

export default function getGuildLayout({
  children,
}: {
  /** giữ lại để các trang guild hiện có không phải sửa */
  back?: boolean;
  children: ReactNode;
}) {
  return <AppLayout subnav={<GuildSubNav />}>{children}</AppLayout>;
}
