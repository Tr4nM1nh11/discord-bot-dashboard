import {
  Avatar,
  Box,
  Card,
  CardBody,
  Flex,
  Grid,
  Heading,
  HStack,
  Icon,
  Text,
} from '@chakra-ui/react';
import { IconType } from 'react-icons';
import { FaHashtag, FaRegSmile, FaRocket, FaShieldAlt, FaUsers, FaUserTag } from 'react-icons/fa';
import type { GuildSnapshot } from '@/config/types/custom-types';

type Props = {
  id: string;
  name?: string;
  icon?: string;
  description?: string | null;
  memberCount?: number | null;
  snapshot?: GuildSnapshot;
};

const NA = 'N/A';

function num(value: number | null | undefined): string {
  return typeof value === 'number' && Number.isFinite(value) ? value.toLocaleString('en-US') : NA;
}

function ratio(value: number | null | undefined, limit: number | null | undefined): string {
  if (value == null) return NA;
  return limit == null ? num(value) : `${num(value)}/${num(limit)}`;
}

/** "only_mentions" -> "Only mentions" */
function label(value: string | null | undefined): string {
  if (!value) return NA;
  const text = value.replace(/_/g, ' ');
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function createdIn(iso: string | null | undefined): string {
  const date = iso ? new Date(iso) : null;
  if (date == null || Number.isNaN(date.getTime())) return `Created: ${NA}`;
  return `Created in ${date.getUTCMonth() + 1}/${date.getUTCFullYear()}`;
}

function uploadLimit(bytes: number | null | undefined): string {
  return bytes == null ? NA : `${Math.round(bytes / (1024 * 1024))} MB`;
}

function tier(value: number | null | undefined): string {
  if (value == null) return NA;
  return value === 0 ? 'None yet' : `Level ${value}`;
}

export function ServerSnapshot({ id, name, icon, description, memberCount, snapshot }: Props) {
  const { members, channels, roles, expressions, boost, security } = snapshot ?? {};
  const totalMembers = members?.total ?? memberCount;

  const emojiCount =
    expressions?.static == null || expressions.animated == null
      ? null
      : expressions.static + expressions.animated;
  // Discord tính giới hạn riêng cho emoji tĩnh và emoji động
  const emojiLimit = expressions?.emojiLimit;

  return (
    <Box as="section">
      <Heading size="md" mb={4}>
        Server Overview
      </Heading>
      <Grid
        templateColumns={{
          base: 'minmax(0, 1fr)',
          sm: 'repeat(2, minmax(0, 1fr))',
          lg: 'repeat(3, minmax(0, 1fr))',
          xl: 'minmax(0, 1.5fr) repeat(3, minmax(0, 1fr))',
        }}
        gap={4}
      >
        <Card
          variant="primary"
          gridColumn={{ base: 'auto', sm: '1 / -1', xl: 'auto' }}
          gridRow={{ xl: 'span 2' }}
          overflow="hidden"
        >
          <Box h="110px" bgGradient="linear(to-r, brand.800, brand.400)" />
          <CardBody px={5} pb={5}>
            <Avatar
              name={name}
              src={icon}
              size="xl"
              rounded="2xl"
              mt="-48px"
              mb={3}
              border="4px solid"
              borderColor="CardBackground"
            />
            <Heading size="md" wordBreak="break-word">
              {name ?? 'Unknown Server'}
            </Heading>
            <Text mt={1} color="TextSecondary">
              {num(totalMembers)} members
            </Text>
            <Text fontSize="sm" color="TextSecondary">
              {createdIn(snapshot?.createdAt)}
            </Text>
            <Text
              mt={3}
              color="TextSecondary"
              fontStyle={description ? 'normal' : 'italic'}
              wordBreak="break-word"
            >
              {description || 'No description'}
            </Text>
            <Text
              mt={3}
              fontSize="xs"
              fontFamily="mono"
              color="TextSecondary"
              wordBreak="break-all"
            >
              ID {id}
            </Text>
          </CardBody>
        </Card>

        <StatCard
          icon={FaUsers}
          title="Member"
          value={num(totalMembers)}
          rows={[
            ['Humans', num(members?.humans)],
            ['Bot', num(members?.bots)],
            ['Online', num(members?.online)],
          ]}
        />
        <StatCard
          icon={FaHashtag}
          title="Channel"
          value={num(channels?.total)}
          rows={[
            ['Text / Announcement', num(channels?.text)],
            ['Forum / Media', num(channels?.forum)],
            ['Voice / Stage', num(channels?.voice)],
          ]}
        />
        <StatCard
          icon={FaUserTag}
          title="Role"
          value={num(roles?.total)}
          rows={[
            ['Bot/integration roles', num(roles?.managed)],
            ['Displayed separately', num(roles?.hoisted)],
            ['With color', num(roles?.colored)],
          ]}
        />
        <StatCard
          icon={FaRegSmile}
          title="Emoji & Sticker"
          value={ratio(emojiCount, emojiLimit == null ? null : emojiLimit * 2)}
          rows={[
            ['Static emoji', ratio(expressions?.static, emojiLimit)],
            ['Animated emoji', ratio(expressions?.animated, emojiLimit)],
            ['Sticker', ratio(expressions?.stickers, expressions?.stickerLimit)],
          ]}
        />
        <StatCard
          icon={FaRocket}
          title="Boost"
          value={num(boost?.count)}
          rows={[
            ['Tier', tier(boost?.tier)],
            ['Booster', num(boost?.boosters)],
            ['Upload limit', uploadLimit(boost?.uploadLimit)],
          ]}
        />
        <StatCard
          icon={FaShieldAlt}
          title="Security"
          value={label(security?.verificationLevel)}
          rows={[
            [
              '2FA for moderators',
              security?.mfaRequired == null ? NA : security.mfaRequired ? 'On' : 'Off',
            ],
            [
              'Content filter',
              security?.contentFilter === 'disabled' ? 'Off' : label(security?.contentFilter),
            ],
            ['Notifications', label(security?.notifications)],
          ]}
        />
      </Grid>
    </Box>
  );
}

function StatCard({
  icon,
  title,
  value,
  rows,
}: {
  icon: IconType;
  title: string;
  value: string;
  rows: [string, string][];
}) {
  return (
    <Card variant="primary" p={5}>
      <CardBody>
        <HStack color="TextSecondary" spacing={2}>
          <Icon as={icon} />
          <Text fontWeight="600">{title}</Text>
        </HStack>
        <Text fontSize="3xl" fontWeight="800" mb={3}>
          {value}
        </Text>
        {rows.map(([key, text]) => (
          <Flex key={key} justify="space-between" gap={3} fontSize="sm" py={0.5}>
            <Text color="TextSecondary">{key}</Text>
            <Text fontWeight="700" textAlign="right">
              {text}
            </Text>
          </Flex>
        ))}
      </CardBody>
    </Card>
  );
}