import {
  Heading,
  Button,
  Card,
  CardHeader,
  CardBody,
  Avatar,
  Flex,
  SimpleGrid,
  Skeleton,
  Text,
  Box,
  Stack,
  Icon,
  Badge,
} from '@chakra-ui/react';
import { config } from '@/config/common';
import { useGuilds } from '@/api/hooks';
import { NextPageWithLayout } from '@/pages/_app';
import AppLayout from '@/components/layout/app';
import { iconUrl } from '@/api/discord';
import Link from 'next/link';
import { FaUsers, FaPlus, FaServer, FaShieldAlt, FaLock } from 'react-icons/fa';
import { usePageStore } from '@/stores';
import { useSession } from '@/utils/auth/hooks';

const ServersPage: NextPageWithLayout = () => {
  const { status } = useSession();

  if (status === 'unauthenticated') return <GuestServers />;

  return (
    <Stack spacing={6}>
      <Box>
        <Heading size="lg" mb={1}>
          ⚙️ Your Servers
        </Heading>
        <Text color="TextSecondary">
          Select a server to view its overview and manage botm1 configurations.
        </Text>
      </Box>

      <GuildSelect />
    </Stack>
  );
};

/** Chưa đăng nhập: chỉ hiện server mẫu, không gọi API nào */
function GuestServers() {
  const promptLogin = usePageStore((s) => s.setLoginPromptOpen);

  return (
    <Stack spacing={6}>
      <Box>
        <Heading size="lg" mb={1}>
          ⚙️ Dashboard preview
        </Heading>
        <Text color="TextSecondary">
          Explore a demo server, or sign in with Discord to manage your own.
        </Text>
      </Box>
      <SimpleGrid columns={{ base: 1, md: 2 }} gap={5}>
        <Card as={Link} href="/preview" variant="primary" p={5}>
          <CardBody as={Flex} align="center" gap={4}>
            <Avatar name="Demo Server" size="lg" rounded="xl" />
            <Box>
              <Text fontWeight="bold" fontSize="lg">
                Demo Server
              </Text>
              <Badge colorScheme="purple">Sample data</Badge>
            </Box>
          </CardBody>
        </Card>
        <Card
          as="button"
          type="button"
          variant="primary"
          p={5}
          textAlign="left"
          onClick={() => promptLogin(true)}
        >
          <CardBody as={Flex} align="center" gap={4}>
            <Icon as={FaLock} w={8} h={8} color="brand.400" />
            <Box>
              <Text fontWeight="bold" fontSize="lg">
                Your servers
              </Text>
              <Text color="TextSecondary">Sign in to open them</Text>
            </Box>
          </CardBody>
        </Card>
      </SimpleGrid>
    </Stack>
  );
}

export function GuildSelect() {
  const guilds = useGuilds();

  if (guilds.status === 'loading')
    return (
      <SimpleGrid columns={{ base: 1, md: 2, xl: 3 }} gap={5}>
        <Skeleton minH="120px" rounded="2xl" />
        <Skeleton minH="120px" rounded="2xl" />
        <Skeleton minH="120px" rounded="2xl" />
      </SimpleGrid>
    );

  if (guilds.status === 'error')
    return (
      <Button w="fit-content" colorScheme="red" onClick={() => guilds.refetch()}>
        Thử lại
      </Button>
    );

  const userGuilds = guilds.data || [];

  if (userGuilds.length === 0) {
    return (
      <Card variant="primary" p={8} textAlign="center">
        <CardBody as={Stack} align="center" spacing={4}>
          <Icon as={FaServer} w={12} h={12} color="gray.500" />
          <Heading size="md" color="TextPrimary">
            You are currently not connecting the bot to any server.
          </Heading>
          <Text color="TextSecondary" maxW="md">
            Invite botm1 to your Discord server to view your server overview and manage settings.
          </Text>
          <Button
            as="a"
            href={config.inviteUrl}
            target="_blank"
            colorScheme="brand"
            leftIcon={<FaPlus />}
            mt={2}
          >
            Add botm1 to Server
          </Button>
        </CardBody>
      </Card>
    );
  }

  return (
    <SimpleGrid columns={{ base: 1, md: 2, xl: 3 }} gap={5}>
      {userGuilds.map((guild: any) => {
        const isOwner = guild.owner === true;
        let hasAdminBit = false;

        if (guild.permissions) {
          try {
            const permissions = BigInt(guild.permissions);
            const ADMINISTRATOR = BigInt(0x8);
            hasAdminBit = (permissions & ADMINISTRATOR) === ADMINISTRATOR;
          } catch {
            hasAdminBit = false;
          }
        }

        const isAdmin = isOwner || hasAdminBit;

        const cardContent = (
          <Card
            variant="primary"
            opacity={isAdmin ? 1 : 0.7}
            cursor={isAdmin ? 'pointer' : 'not-allowed'}
            _hover={
              isAdmin ? { transform: 'translateY(-4px)', transition: 'all 0.2s', shadow: 'lg' } : {}
            }
            p={2}
          >
            <CardHeader as={Flex} flexDirection="row" alignItems="center" gap={4}>
              <Avatar src={iconUrl(guild)} name={guild.name} size="lg" rounded="xl" />
              <Box overflow="hidden" flex="1">
                <Text fontWeight="bold" fontSize="lg" isTruncated>
                  {guild.name}
                </Text>
                <Flex align="center" gap={2} mt={1} flexWrap="wrap">
                  {isAdmin ? (
                    <Badge
                      colorScheme="green"
                      fontSize="xs"
                      display="flex"
                      alignItems="center"
                      gap={1}
                    >
                      <Icon as={FaShieldAlt} /> Admin
                    </Badge>
                  ) : (
                    <Badge colorScheme="gray" fontSize="xs">
                      No Admin Access
                    </Badge>
                  )}
                  <Badge
                    colorScheme="purple"
                    fontSize="xs"
                    display="flex"
                    alignItems="center"
                    gap={1}
                  >
                    <Icon as={FaUsers} />
                    {guild.approximate_member_count || 'N/A'} Members
                  </Badge>
                </Flex>
              </Box>
            </CardHeader>
          </Card>
        );

        if (isAdmin) {
          return (
            <Link
              key={guild.id}
              href={`/guilds/${guild.id}`}
              passHref
              style={{ textDecoration: 'none' }}
            >
              {cardContent}
            </Link>
          );
        }

        return <Box key={guild.id}>{cardContent}</Box>;
      })}
    </SimpleGrid>
  );
}

ServersPage.getLayout = (c) => <AppLayout allowGuest>{c}</AppLayout>;
export default ServersPage;