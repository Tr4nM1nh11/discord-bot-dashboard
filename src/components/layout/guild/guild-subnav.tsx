import { Avatar, Box, Button, Flex, HStack, Icon, Text } from '@chakra-ui/react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { ReactElement, ReactNode } from 'react';
import { FaChevronLeft, FaHome } from 'react-icons/fa';
import { IoSettings } from 'react-icons/io5';
import { iconUrl } from '@/api/discord';
import { useGuildPreview } from '@/api/hooks';
import { guild as view } from '@/config/translations/guild';
import { getFeatures } from '@/utils/common';

/**
 * Thanh điều hướng ngang trong từng server (thay cho sidebar cũ)
 */
export function GuildSubNav() {
  const router = useRouter();
  const { guild: guildId, feature: activeId } = router.query as {
    guild?: string;
    feature?: string;
  };
  const { guild } = useGuildPreview(guildId ?? '');
  const t = view.useTranslations();
  const base = `/guilds/${guildId ?? ''}`;

  return (
    <Box mb={6}>
      <HStack spacing={3} mb={3}>
        <Button
          as={Link}
          href="/user/servers"
          size="sm"
          rounded="full"
          leftIcon={<FaChevronLeft />}
        >
          Servers
        </Button>
        {guild != null && <Avatar size="sm" name={guild.name} src={iconUrl(guild)} />}
        <Text fontWeight="700" fontSize="lg" noOfLines={1}>
          {guild?.name}
        </Text>
      </HStack>
      {guildId != null && (
        <Flex gap={2} overflowX="auto" pb={2}>
          <Tab href={base} active={router.route === '/guilds/[guild]'} icon={<Icon as={FaHome} />}>
            Overview
          </Tab>
          <Tab
            href={`${base}/settings`}
            active={router.route === '/guilds/[guild]/settings'}
            icon={<Icon as={IoSettings} />}
          >
            {t.bn.settings}
          </Tab>
          {getFeatures().map((feature) => (
            <Tab
              key={feature.id}
              href={`${base}/features/${feature.id}`}
              active={activeId === feature.id}
              icon={feature.icon}
            >
              {feature.name}
            </Tab>
          ))}
        </Flex>
      )}
    </Box>
  );
}

function Tab({
  href,
  active,
  icon,
  children,
}: {
  href: string;
  active: boolean;
  icon?: ReactElement;
  children: ReactNode;
}) {
  return (
    <Button
      as={Link}
      href={href}
      size="sm"
      rounded="full"
      flexShrink={0}
      leftIcon={icon}
      bg={active ? 'Brand' : 'CardBackground'}
      color={active ? 'white' : 'TextPrimary'}
      _hover={{ opacity: 0.85 }}
    >
      {children}
    </Button>
  );
}
