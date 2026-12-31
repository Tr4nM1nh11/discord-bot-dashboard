import { Alert, AlertIcon, Flex, Heading, SimpleGrid } from '@chakra-ui/react';
import { FeatureItem } from '@/components/feature/FeatureItem';
import { ServerSnapshot } from '@/components/guild/ServerSnapshot';
import { LoginButton } from '@/components/auth/LoginButton';
import { SiteShell } from '@/components/layout/app';
import { guild as view } from '@/config/translations/guild';
import type { GuildSnapshot } from '@/config/types/custom-types';
import { NextPageWithLayout } from '@/pages/_app';
import { usePageStore } from '@/stores';
import { useSession } from '@/utils/auth/hooks';
import { getFeatures } from '@/utils/common';

/** Dữ liệu mẫu viết cứng: trang này không gọi API, không lộ server của ai */
const demo: GuildSnapshot = {
  createdAt: '2025-01-15T00:00:00Z',
  members: { total: 128, humans: 118, bots: 10, online: 37 },
  channels: { total: 18, text: 11, forum: 1, voice: 6 },
  roles: { total: 24, managed: 8, hoisted: 3, colored: 15 },
  expressions: { static: 27, animated: 4, stickers: 2, emojiLimit: 50, stickerLimit: 5 },
  boost: { count: 2, tier: 1, boosters: 2, uploadLimit: 10 * 1024 * 1024 },
  security: {
    verificationLevel: 'medium',
    mfaRequired: true,
    contentFilter: 'all_members',
    notifications: 'only_mentions',
  },
};

const PreviewPage: NextPageWithLayout = () => {
  const t = view.useTranslations();
  const { status } = useSession();
  const promptLogin = usePageStore((s) => s.setLoginPromptOpen);

  return (
    <Flex direction="column" gap={6}>
      <Alert status="info" rounded="2xl" gap={3} flexWrap="wrap">
        <AlertIcon m={0} />
        Demo preview with sample data. Nothing is saved here.
        {status === 'unauthenticated' && <LoginButton size="sm" ml="auto" />}
      </Alert>
      <ServerSnapshot
        id="000000000000000000"
        name="Demo Server"
        description="A sample community to preview the BotM1 dashboard."
        snapshot={demo}
      />
      <Heading size="md">{t.features}</Heading>
      {/* Trang demo không ghi gì: chặn mọi nút trong danh sách tính năng */}
      <SimpleGrid
        columns={{ base: 1, md: 2, xl: 3 }}
        gap={3}
        onClickCapture={(e) => {
          if (!(e.target as HTMLElement).closest('button')) return;
          e.stopPropagation();
          if (status === 'unauthenticated') promptLogin(true);
        }}
      >
        {getFeatures().map((feature) => (
          <FeatureItem key={feature.id} guild="demo" feature={feature} enabled={false} />
        ))}
      </SimpleGrid>
    </Flex>
  );
};

PreviewPage.getLayout = (c) => <SiteShell>{c}</SiteShell>;
export default PreviewPage;