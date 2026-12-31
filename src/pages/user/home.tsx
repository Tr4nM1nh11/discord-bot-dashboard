import { Box, Button, Flex, Grid, Heading, HStack, Stack, Text } from '@chakra-ui/react';
import fs from 'fs';
import { GetStaticProps } from 'next';
import Link from 'next/link';
import path from 'path';
import { ReactNode } from 'react';
import { FaPlus, FaServer } from 'react-icons/fa';
import { BotStats, useBotStats } from '@/api/stats';
import { CommandShowcase } from '@/components/home/CommandShowcase';
import { HeroStats } from '@/components/home/HeroStats';
import { SiteShell } from '@/components/layout/app';

type Props = { popups: string[] };

const statusInfo = {
  checking: { label: 'Checking bot status', color: 'yellow.400' },
  online: { label: 'Bot online', color: 'green.400' },
  offline: { label: 'Bot offline', color: 'red.400' },
};

function StatusPill({ status }: { status: BotStats['status'] }) {
  const info = statusInfo[status];

  return (
    <HStack
      alignSelf="flex-start"
      spacing={2}
      px={4}
      py={1}
      rounded="full"
      border="1px solid"
      borderColor="blackAlpha.200"
      _dark={{ borderColor: 'whiteAlpha.300' }}
    >
      <Box w={2} h={2} rounded="full" bg={info.color} />
      <Text fontSize="sm" fontWeight="600">
        {info.label}
      </Text>
    </HStack>
  );
}

function HomePage({ popups }: Props) {
  const stats = useBotStats();

  return (
    <Grid
      templateColumns={{ base: 'minmax(0, 1fr)', lg: 'minmax(0, 1.1fr) minmax(0, 1fr)' }}
      gap={{ base: 10, lg: 12 }}
      alignItems="center"
    >
      <Stack spacing={6}>
        <StatusPill status={stats.status} />
        <Heading
          as="h1"
          fontSize={{ base: '4xl', sm: '5xl', xl: '6xl' }}
          lineHeight="1.15"
          fontWeight="800"
        >
          <Text
            as="span"
            display="block"
            bgGradient="linear(to-r, brand.500, brand.300)"
            _dark={{ bgGradient: 'linear(to-r, brand.300, brand.200)' }}
            bgClip="text"
          >
            Manage smarter.
          </Text>
          <Text as="span" display="block">
            Engage more.
          </Text>
        </Heading>
        <Text color="TextSecondary" fontSize={{ base: 'md', md: 'lg' }} lineHeight="1.7" maxW="lg">
          BotM1 brings moderation tools, automatic leveling and a server economy into one bot, so
          your team spends less time on routine work and your members have more reasons to stay.
        </Text>
        <Flex gap={4} flexWrap="wrap">
          <Button
            as="a"
            href="/api/invite"
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
            rounded="full"
            leftIcon={<FaPlus />}
            bg="brand.400"
            color="white"
            boxShadow="0 10px 30px var(--chakra-colors-brandAlpha-500)"
            _hover={{ bg: 'brand.500', transform: 'translateY(-2px)' }}
          >
            Add bot to your server
          </Button>
          <Button
            as={Link}
            href="/user/servers"
            size="lg"
            rounded="full"
            variant="outline"
            leftIcon={<FaServer />}
          >
            Dashboard
          </Button>
        </Flex>
        <HeroStats stats={stats} />
      </Stack>
      <CommandShowcase images={popups} />
    </Grid>
  );
}

HomePage.getLayout = (c: ReactNode) => <SiteShell>{c}</SiteShell>;
export default HomePage;

// Chạy lúc build: lấy tất cả ảnh trong public/popups
export const getStaticProps: GetStaticProps<Props> = async () => {
  const folder = path.join(process.cwd(), 'public', 'popups');
  const files = fs.existsSync(folder) ? fs.readdirSync(folder) : [];
  const popups = files
    .filter((file) => /\.(png|jpe?g|webp|gif)$/i.test(file))
    .sort()
    .map((file) => `/popups/${encodeURIComponent(file)}`);

  return { props: { popups } };
};