import {
  Box,
  Button,
  Flex,
  HStack,
  Icon,
  IconButton,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Text,
  useColorMode,
} from '@chakra-ui/react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { FaCrown, FaPlus } from 'react-icons/fa';
import { IoMdMoon, IoMdSunny } from 'react-icons/io';
import { IoMenuOutline } from 'react-icons/io5';
import { UserMenu } from '@/components/menu/UserMenu';
import { config } from '@/config/common';

const links = [
  { label: 'Feature', href: '/feature' },
  { label: 'Dashboard', href: '/user/servers' },
  { label: 'Feedback', href: '/feedback' },
  { label: 'Premium', href: '/premium' },
];

export function TopNavbar() {
  const { pathname } = useRouter();
  const { toggleColorMode } = useColorMode();

  const isActive = (href: string) =>
    href === '/user/servers'
      ? pathname === href || pathname.startsWith('/guilds')
      : pathname === href;

  return (
    <Box as="header" pos="sticky" top={0} zIndex="sticky" px={{ base: 3, md: 6 }} pt={3}>
      <Flex
        as="nav"
        maxW="1200px"
        mx="auto"
        align="center"
        justify="space-between"
        gap={2}
        px={{ base: 3, md: 4 }}
        py={2}
        rounded="full"
        bg="whiteAlpha.900"
        border="1px solid"
        borderColor="blackAlpha.100"
        boxShadow="0 10px 30px rgba(15, 17, 40, 0.15)"
        backdropFilter="blur(16px)"
        _dark={{ bg: 'rgba(30, 32, 60, 0.85)', borderColor: 'whiteAlpha.200' }}
      >
        <HStack as={Link} href="/user/home" spacing={2} flexShrink={0}>
        <Flex
          w={9}
          h={9}
          rounded="xl"
          overflow="hidden"
          align="center"
          justify="center"
          bg="#1a1d2e"
        >
          <Box
            as="img"
            src="/logo-botm1.png"
            alt="BotM1"
            w="100%"
            h="100%"
            objectFit="cover"
          />
        </Flex>
          <Text fontWeight="800" fontSize="lg">
            BotM1
          </Text>
        </HStack>

        <HStack display={{ base: 'none', lg: 'flex' }} spacing={1}>
          {links.map((link) => (
            <Button
              key={link.href}
              as={Link}
              href={link.href}
              variant="ghost"
              rounded="full"
              size="sm"
              fontWeight={isActive(link.href) ? '700' : '500'}
              bg={isActive(link.href) ? 'blackAlpha.100' : 'transparent'}
              _dark={{ bg: isActive(link.href) ? 'whiteAlpha.200' : 'transparent' }}
              color={link.label === 'Premium' ? 'orange.400' : undefined}
              leftIcon={link.label === 'Premium' ? <FaCrown /> : undefined}
            >
              {link.label}
            </Button>
          ))}
        </HStack>

        <HStack spacing={1}>
          <Button
            as="a"
            href="/api/invite"
            target="_blank"
            rel="noopener noreferrer"
            display={{ base: 'none', md: 'inline-flex' }}
            size="sm"
            rounded="full"
            leftIcon={<FaPlus />}
            bg="#5865F2"
            color="white"
            _hover={{ bg: '#4752C4' }}
          >
            Invite bot
          </Button>
          <IconButton
            aria-label="Toggle color mode"
            variant="ghost"
            rounded="full"
            size="sm"
            onClick={toggleColorMode}
            icon={
              // Render cả 2 icon và ẩn bằng CSS để tránh lỗi hydration
              <Box as="span" display="inline-flex">
                <Icon as={IoMdMoon} _dark={{ display: 'none' }} />
                <Icon as={IoMdSunny} display="none" _dark={{ display: 'block' }} />
              </Box>
            }
          />
          <UserMenu />
          <Box display={{ base: 'block', lg: 'none' }}>
            <Menu placement="bottom-end">
              <MenuButton
                as={IconButton}
                aria-label="Open menu"
                variant="ghost"
                rounded="full"
                size="sm"
                icon={<Icon as={IoMenuOutline} w={5} h={5} />}
              />
              <MenuList bg="CardBackground" boxShadow="xl" rounded="2xl" p={2}>
                {links.map((link) => (
                  <MenuItem key={link.href} as={Link} href={link.href} rounded="lg">
                    {link.label}
                  </MenuItem>
                ))}
                <MenuItem
                  as="a"
                  href="/api/invite"
                  target="_blank"
                  rel="noopener noreferrer"
                  rounded="lg"
                >
                  Invite bot
                </MenuItem>
              </MenuList>
            </Menu>
          </Box>
        </HStack>
      </Flex>
    </Box>
  );
}
