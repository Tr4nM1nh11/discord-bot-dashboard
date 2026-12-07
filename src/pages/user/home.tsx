import {
  Heading,
  Button,
  Card,
  CardBody,
  Flex,
  SimpleGrid,
  Text,
  Box,
  Stack,
  Icon,
  HStack,
  Badge,
} from '@chakra-ui/react';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { config } from '@/config/common';
import { NextPageWithLayout } from '@/pages/_app';
import AppLayout from '@/components/layout/app';
import { useGuilds } from '@/api/hooks';
import { FaMusic, FaShieldAlt, FaChartLine, FaServer, FaPlug, FaPlus } from 'react-icons/fa';

type BotStatus = 'loading' | 'online' | 'offline';

// Kiểm tra API bot (Render) có phản hồi hay không
function useBotStatus(): BotStatus {
  const [status, setStatus] = useState<BotStatus>('loading');

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 60000);

    fetch(config.apiUrl ?? 'https://discordbotpy-1.onrender.com', {
      mode: 'no-cors',
      signal: controller.signal,
    })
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

const statusInfo: Record<BotStatus, { label: string; color: string }> = {
  loading: { label: 'Checking...', color: 'yellow' },
  online: { label: 'Online', color: 'green' },
  offline: { label: 'Offline', color: 'red' },
};

function StatCard(props: { icon: any; title: string; children: React.ReactNode }) {
  return (
    <Card variant="primary" p={2}>
      <CardBody as={HStack} spacing={4}>
        <Flex
          align="center"
          justify="center"
          w={12}
          h={12}
          rounded="xl"
          bg="whiteAlpha.100"
          flexShrink={0}
        >
          <Icon as={props.icon} w={5} h={5} color="brand.400" />
        </Flex>
        <Box>
          <Text color="TextSecondary" fontSize="sm">
            {props.title}
          </Text>
          {props.children}
        </Box>
      </CardBody>
    </Card>
  );
}

function FeatureCard(props: { icon: any; color: string; title: string; text: string }) {
  return (
    <Card
      variant="primary"
      p={2}
      _hover={{ transform: 'translateY(-4px)', borderColor: 'brand.400' }}
    >
      <CardBody as={Stack} spacing={3}>
        <Icon as={props.icon} w={8} h={8} color={props.color} />
        <Heading size="sm">{props.title}</Heading>
        <Text color="TextSecondary" fontSize="sm">
          {props.text}
        </Text>
      </CardBody>
    </Card>
  );
}

const HomePage: NextPageWithLayout = () => {
  const status = useBotStatus();
  const guilds = useGuilds();
  const manageable = guilds.data?.filter((g) => config.guild.filter(g)).length;
  const info = statusInfo[status];

  return (
    <Stack spacing={8}>
      {/* Banner */}
      <Box
        position="relative"
        overflow="hidden"
        p={{ base: 6, md: 10 }}
        rounded="2xl"
        bgGradient="linear(to-br, #5865F2, #7B3FE4, #2B2D6E)"
        color="white"
        shadow="0 20px 50px rgba(88, 101, 242, 0.3)"
      >
        <Box
          position="absolute"
          top="-80px"
          right="-60px"
          w="260px"
          h="260px"
          rounded="full"
          bg="whiteAlpha.200"
          filter="blur(60px)"
        />
        <Stack position="relative" spacing={4}>
          <Heading size="xl">Level Up Your Discord With BotM1! 🚀</Heading>
          <Text fontSize="lg" opacity={0.9} maxW="2xl">
            BotM1 is an all-in-one Discord bot designed to automate, entertain, and manage your
            community effortlessly.
          </Text>
          <Flex gap={3} flexWrap="wrap" pt={2}>
            <Button
              as="a"
              href={config.inviteUrl}
              target="_blank"
              size="lg"
              leftIcon={<FaPlus />}
              bg="white"
              color="#5865F2"
              _hover={{ bg: 'gray.100' }}
            >
              Add BotM1 to Discord
            </Button>
            <Button
              as={Link}
              href="/user/servers"
              size="lg"
              variant="outline"
              color="white"
              borderColor="whiteAlpha.600"
              _hover={{ bg: 'whiteAlpha.200' }}
            >
              Open my servers
            </Button>
          </Flex>
        </Stack>
      </Box>

      {/* Thống kê nhanh */}
      <SimpleGrid columns={{ base: 1, md: 2 }} gap={5}>
        <StatCard icon={FaPlug} title="Bot status">
          <Badge colorScheme={info.color} fontSize="sm" px={2} rounded="md">
            {info.label}
          </Badge>
        </StatCard>
        <StatCard icon={FaServer} title="Servers you can manage">
          <Text fontSize="2xl" fontWeight="700">
            {manageable ?? '...'}
          </Text>
        </StatCard>
      </SimpleGrid>

      {/* Tính năng nổi bật */}
      <Box>
        <Heading size="md" mb={4}>
          ✨ Key Features
        </Heading>
        <SimpleGrid columns={{ base: 1, md: 3 }} gap={5}>
          <FeatureCard
            icon={FaShieldAlt}
            color="brand.400"
            title="Auto Moderation"
            text="Keep your server safe with automated spam filters, word blacklists, and role management."
          />
          <FeatureCard
            icon={FaMusic}
            color="purple.400"
            title="High Quality Music"
            text="Play seamless music from multiple platforms with custom playlists and audio controls."
          />
          <FeatureCard
            icon={FaChartLine}
            color="green.400"
            title="Server Analytics"
            text="Track member activity, message stats, and server growth in real time."
          />
        </SimpleGrid>
      </Box>
    </Stack>
  );
};

HomePage.getLayout = (c) => <AppLayout>{c}</AppLayout>;
export default HomePage;