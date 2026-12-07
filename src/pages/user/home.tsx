import { Box, Button, Flex, Heading, HStack, Icon, Stack, Text } from '@chakra-ui/react';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';
import { config } from '@/config/common';
import { NextPageWithLayout } from '@/pages/_app';
import AppLayout from '@/components/layout/app';

const API_URL = config.apiUrl ?? 'https://discordbotpy-1.onrender.com';

type BotStatus = 'loading' | 'online' | 'offline';

// Kiểm tra API bot có phản hồi không
function useBotStatus(): BotStatus {
  const [status, setStatus] = useState<BotStatus>('loading');

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 60000);

    fetch(API_URL, { mode: 'no-cors', signal: controller.signal })
      .then(() => setStatus('online'))
      .catch(() => setStatus('offline'))
      .finally(() => clearTimeout(timer));

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, []);

  return status;
}

// Lấy số server / thành viên từ API bot (đường dẫn /stats). Nếu API chưa có thì tự ẩn.
function useBotStats() {
  const [stats, setStats] = useState<{ servers: number; members: number } | null>(null);

  useEffect(() => {
    fetch(`${API_URL}/stats`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d && typeof d.servers === 'number' && typeof d.members === 'number') setStats(d);
      })
      .catch(() => undefined);
  }, []);

  return stats;
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <Box>
      <Text fontSize={{ base: '4xl', md: '5xl' }} fontWeight="800" lineHeight="1.1">
        {value}
      </Text>
      <Text color="TextSecondary" fontWeight="600" fontSize="lg">
        {label}
      </Text>
    </Box>
  );
}

const statusText: Record<BotStatus, string> = {
  loading: '...',
  online: 'Online',
  offline: 'Offline',
};

const HomePage: NextPageWithLayout = () => {
  const status = useBotStatus();
  const stats = useBotStats();

  return (
    <Stack spacing={14}>
      <Flex
        direction={{ base: 'column', lg: 'row' }}
        align="center"
        justify="space-between"
        gap={10}
      >
        <Stack spacing={7} maxW="2xl">
          <Heading as="h1" fontSize={{ base: '4xl', md: '6xl' }} lineHeight="1.15" fontWeight="800">
            <Text
              as="span"
              display="block"
              bgGradient="linear(to-r, #C4B5FD, #F472B6)"
              bgClip="text"
            >
              Manage Your Server
            </Text>
            <Text as="span" display="block">
              Smart &amp; Effortless
            </Text>
          </Heading>

          <Text fontSize={{ base: 'lg', md: 'xl' }} color="TextSecondary">
            BotM1 is an all-in-one Discord bot designed to automate, entertain, and manage your
            community effortlessly.
          </Text>

          <Flex gap={4} flexWrap="wrap" pt={2}>
            <Button
              as="a"
              href={config.inviteUrl}
              target="_blank"
              h="60px"
              px={8}
              rounded="full"
              fontSize="lg"
              bg="#B8C0FF"
              color="#1B1B3A"
              boxShadow="0 0 0 4px rgba(255, 255, 255, 0.6)"
              rightIcon={<FiArrowUpRight />}
              _hover={{ bg: '#CAD0FF' }}
            >
              Add bot to server
            </Button>
            <Button
              as={Link}
              href="/user/servers"
              h="60px"
              px={8}
              rounded="full"
              fontSize="lg"
              variant="outline"
              borderWidth="2px"
              borderColor="brand.400"
            >
              Open servers
            </Button>
          </Flex>
        </Stack>

        {/* Khung trang trí bên phải */}
        <Box
          display={{ base: 'none', lg: 'block' }}
          position="relative"
          w="320px"
          h="320px"
          flexShrink={0}
        >
          <Box
            position="absolute"
            inset={0}
            rounded="full"
            bgGradient="linear(to-br, #5865F2, #F472B6)"
            filter="blur(80px)"
            opacity={0.5}
          />
          <Flex
            position="relative"
            w="full"
            h="full"
            rounded="40px"
            transform="rotate(-6deg)"
            align="center"
            justify="center"
            bg="whiteAlpha.100"
            border="4px solid"
            borderColor="whiteAlpha.700"
            backdropFilter="blur(10px)"
          >
            <Icon as={config.icon} w="140px" h="140px" color="brand.400" />
          </Flex>
        </Box>
      </Flex>

      {/* Thống kê */}
      <HStack spacing={{ base: 8, md: 16 }} flexWrap="wrap" align="flex-start">
        <Stat value={statusText[status]} label="Bot status" />
        {stats && (
          <>
            <Stat value={stats.servers.toLocaleString('en-US')} label="Servers" />
            <Stat value={stats.members.toLocaleString('en-US')} label="Members" />
          </>
        )}
      </HStack>
    </Stack>
  );
};

HomePage.getLayout = (c) => <AppLayout>{c}</AppLayout>;
export default HomePage;