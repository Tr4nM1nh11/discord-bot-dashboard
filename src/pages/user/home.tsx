import { Box, Button, Flex, Grid, Heading, HStack, Stack, Text } from '@chakra-ui/react';
import Link from 'next/link';
import { ReactNode } from 'react';
import { FaPlus, FaServer } from 'react-icons/fa';
import { useBotStats } from '@/api/stats';
import AppLayout from '@/components/layout/app';
import { NextPageWithLayout } from '@/pages/_app';

const statusInfo = {
  checking: { label: 'Checking', color: 'yellow.400' },
  online: { label: 'Online', color: 'green.400' },
  offline: { label: 'Offline', color: 'red.400' },
};

function Stat({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Box>
      <Box fontSize={{ base: '3xl', md: '4xl' }} fontWeight="800" lineHeight="1.2">
        {children}
      </Box>
      <Text color="TextSecondary" fontSize="sm" fontWeight="600">
        {label}
      </Text>
    </Box>
  );
}

function StatsRow() {
  const stats = useBotStats();
  const status = statusInfo[stats.status];

  return (
    <Flex gap={{ base: 8, md: 12 }} flexWrap="wrap" pt={4}>
      <Stat label="Bot status">
        <HStack spacing={3}>
          <Box w={3} h={3} rounded="full" bg={status.color} boxShadow="0 0 12px currentColor" />
          <Text as="span">{status.label}</Text>
        </HStack>
      </Stat>
      {stats.servers != null && (
        <Stat label="Servers">{stats.servers.toLocaleString('en-US')}</Stat>
      )}
      {stats.members != null && (
        <Stat label="Members">{stats.members.toLocaleString('en-US')}</Stat>
      )}
    </Flex>
  );
}

function Message({ name, color, children }: { name: string; color: string; children: ReactNode }) {
  return (
    <HStack align="start" spacing={3}>
      <Box w={9} h={9} rounded="full" bg={color} flexShrink={0} />
      <Box minW={0}>
        <Text fontWeight="700" fontSize="sm" color="white">
          {name}
        </Text>
        <Box fontSize="sm" color="gray.300">
          {children}
        </Box>
      </Box>
    </HStack>
  );
}

// Khung minh họa lệnh bot (chỉ là hình ảnh trang trí)
function CommandMockup() {
  return (
    <Box
      aria-hidden
      p={5}
      rounded="2xl"
      bg="#2B2D31"
      border="5px solid"
      borderColor="white"
      boxShadow="0 30px 70px rgba(88, 101, 242, 0.35)"
      transform={{ lg: 'rotate(2deg)' }}
      _dark={{ borderColor: '#D9DDF7' }}
    >
      <Stack spacing={5}>
        <Message name="you" color="orange.300">
          /help
        </Message>
        <Message name="BotM1" color="#5865F2">
          <Box mt={1} p={3} rounded="md" bg="#232428" borderLeft="4px solid #5865F2">
            <Text fontWeight="700" color="white" mb={1}>
              BotM1 command center
            </Text>
            <Text>🛡️ Auto Moderation</Text>
            <Text>🎵 High Quality Music</Text>
            <Text>📈 Server Analytics</Text>
          </Box>
        </Message>
      </Stack>
    </Box>
  );
}

const HomePage: NextPageWithLayout = () => {
  return (
    <Grid
      templateColumns={{ base: '1fr', lg: '1.2fr 1fr' }}
      gap={{ base: 10, lg: 14 }}
      alignItems="center"
      minH={{ lg: '65vh' }}
    >
      <Stack spacing={6}>
        <Heading as="h1" fontSize={{ base: '4xl', md: '6xl' }} lineHeight="1.15" fontWeight="800">
          <Text as="span" bgGradient="linear(to-r, #5865F2, #C66BE8)" bgClip="text">
            Level up your server
          </Text>
          <br />
          with BotM1
        </Heading>
        <Text color="TextSecondary" fontSize={{ base: 'md', md: 'lg' }} maxW="xl">
          An all-in-one Discord bot designed to automate, entertain, and manage your community
          effortlessly.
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
            bg="#5865F2"
            color="white"
            boxShadow="0 10px 30px rgba(88, 101, 242, 0.45)"
            _hover={{ bg: '#4752C4', transform: 'translateY(-2px)' }}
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
        <StatsRow />
      </Stack>
      <CommandMockup />
    </Grid>
  );
};

HomePage.getLayout = (c) => <AppLayout>{c}</AppLayout>;
export default HomePage;
