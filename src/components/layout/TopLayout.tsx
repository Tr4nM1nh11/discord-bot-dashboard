import { Box, Button, Flex, HStack, Icon, Text } from '@chakra-ui/react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { ReactNode } from 'react';
import { FaPlus } from 'react-icons/fa';
import { useSelfUserQuery } from '@/api/hooks';
import { QueryStatus } from '@/components/panel/QueryPanel';
import { LoadingPanel } from '@/components/panel/LoadingPanel';
import { ThemeSwitch } from '@/components/ThemeSwitch';
import { UserMenu } from '@/components/menu/UserMenu';
import { config } from '@/config/common';

const links = [
  { name: 'Dashboard', path: '/user/home' },
  { name: 'Servers', path: '/user/servers' },
  { name: 'How to Use', path: '/user/guide' },
];

function NavLinks({ route }: { route: string }) {
  return (
    <>
      {links.map((item) => {
        const active = route === item.path;

        return (
          <Button
            key={item.path}
            as={Link}
            href={item.path}
            variant="ghost"
            rounded="full"
            size="md"
            fontWeight={active ? '700' : '500'}
            bg={active ? 'brandAlpha.100' : 'transparent'}
            color="TextPrimary"
            flexShrink={0}
          >
            {item.name}
          </Button>
        );
      })}
    </>
  );
}

function TopNavbar() {
  const route = useRouter().route;

  return (
    <Box pos="sticky" top={0} zIndex="sticky" px={{ base: 3, md: 6 }} pt={{ base: 3, md: 5 }}>
      <Flex
        maxW="1200px"
        mx="auto"
        align="center"
        justify="space-between"
        gap={3}
        px={{ base: 4, md: 6 }}
        py={3}
        rounded="full"
        bg="CardBackground"
        border="1px solid"
        borderColor="whiteAlpha.100"
        shadow="0 10px 30px rgba(0, 0, 0, 0.25)"
      >
        <Flex as={Link} href="/user/home" align="center" gap={3}>
          <Flex
            w={10}
            h={10}
            rounded="full"
            align="center"
            justify="center"
            bgGradient="linear(to-br, #5865F2, #7B3FE4)"
          >
            <Icon as={config.icon} w={5} h={5} color="white" />
          </Flex>
          <Text fontSize="xl" fontWeight="800">
            {config.name}
          </Text>
        </Flex>

        <HStack spacing={1} display={{ base: 'none', md: 'flex' }}>
          <NavLinks route={route} />
        </HStack>

        <HStack spacing={3}>
          <Button
            as="a"
            href={config.inviteUrl}
            target="_blank"
            rounded="full"
            leftIcon={<FaPlus />}
            bgGradient="linear(to-r, #5865F2, #7B3FE4)"
            color="white"
            _hover={{ opacity: 0.9 }}
            display={{ base: 'none', '3sm': 'inline-flex' }}
          >
            Add bot
          </Button>
          <ThemeSwitch secondary />
          <UserMenu color="TextPrimary" shadow="normal" bg="CardBackground" />
        </HStack>
      </Flex>

      {/* Menu cho điện thoại */}
      <HStack
        display={{ base: 'flex', md: 'none' }}
        mt={3}
        spacing={1}
        overflowX="auto"
        justify="center"
      >
        <NavLinks route={route} />
      </HStack>
    </Box>
  );
}

export function TopLayout({ children }: { children: ReactNode }) {
  const query = useSelfUserQuery();

  return (
    <Flex direction="column" h="full" w="full" overflow="auto">
      <TopNavbar />
      <QueryStatus query={query} loading={<LoadingPanel />} error="Failed to load user info">
        <Box
          mx="auto"
          w="full"
          maxW="1200px"
          flex={1}
          my={{ base: '30px', md: '50px' }}
          px={{ base: '24px', '3sm': '30px' }}
        >
          {children}
        </Box>
      </QueryStatus>
    </Flex>
  );
}