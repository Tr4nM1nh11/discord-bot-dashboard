import {
  Center,
  Flex,
  Heading,
  SimpleGrid,
  Text,
  Button,
  Icon,
  Box,
  Card,
  CardBody,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
} from '@chakra-ui/react';
import { LoadingPanel } from '@/components/panel/LoadingPanel';
import { QueryStatus } from '@/components/panel/QueryPanel';
import { config } from '@/config/common';
import { guild as view } from '@/config/translations/guild';
import { BsMailbox } from 'react-icons/bs';
import { FaRobot, FaUsers, FaComments, FaTerminal } from 'react-icons/fa';
import { useGuildInfoQuery } from '@/api/hooks';
import { useRouter } from 'next/router';
import { getFeatures } from '@/utils/common';
import { Banner } from '@/components/GuildBanner';
import { FeatureItem } from '@/components/feature/FeatureItem';
import type { CustomGuildInfo } from '@/config/types/custom-types';
import { NextPageWithLayout } from '@/pages/_app';
import getGuildLayout from '@/components/layout/guild/get-guild-layout';

const GuildPage: NextPageWithLayout = () => {
  const t = view.useTranslations();
  const guild = useRouter().query.guild as string;
  const query = useGuildInfoQuery(guild);

  return (
    <QueryStatus query={query} loading={<LoadingPanel />} error={t.error.load}>
      {query.data != null ? (
        <GuildPanel guild={guild} info={query.data} />
      ) : (
        <NotJoined guild={guild} />
      )}
    </QueryStatus>
  );
};

function GuildPanel({ guild: id, info }: { guild: string; info: CustomGuildInfo }) {
  const t = view.useTranslations();

  // Đọc dữ liệu động từ API (nếu chưa có thì mặc định bằng 0)
  const analytics = (info as any).analytics || {};
  const memberCount = (info as any).memberCount ?? (info as any).members ?? 0;
  const messages24h = analytics.messages ?? 0;
  const commands24h = analytics.commands ?? 0;
  const totalCommands = analytics.totalCommands ?? 0;

  return (
    <Flex direction="column" gap={6}>
      <Banner />

      {/* 1. Bảng số liệu thống kê Server */}
      <Box>
        <Heading size="md" mb={4}>
          📊 Server Analytics
        </Heading>
        <SimpleGrid columns={{ base: 1, sm: 2, '2xl': 4 }} gap={4}>
          {/* Members Count */}
          <Card variant="primary" bg="CardBackground" rounded="2xl">
            <CardBody>
              <Stat>
                <Flex align="center" justify="space-between" mb={2}>
                  <StatLabel color="TextSecondary" fontWeight="bold">
                    Total Members
                  </StatLabel>
                  <Icon as={FaUsers} w={5} h={5} color="purple.400" />
                </Flex>
                <StatNumber fontSize="2xl">{memberCount}</StatNumber>
                <StatHelpText mb={0} color="TextSecondary" fontSize="xs">
                  Live Discord members
                </StatHelpText>
              </Stat>
            </CardBody>
          </Card>

          {/* Messages (24h) */}
          <Card variant="primary" bg="CardBackground" rounded="2xl">
            <CardBody>
              <Stat>
                <Flex align="center" justify="space-between" mb={2}>
                  <StatLabel color="TextSecondary" fontWeight="bold">
                    Messages (24h)
                  </StatLabel>
                  <Icon as={FaComments} w={5} h={5} color="blue.400" />
                </Flex>
                <StatNumber fontSize="2xl">{messages24h.toLocaleString()}</StatNumber>
                <StatHelpText mb={0} color="TextSecondary" fontSize="xs">
                  Recorded in 24 hours
                </StatHelpText>
              </Stat>
            </CardBody>
          </Card>

          {/* Commands (24h) */}
          <Card variant="primary" bg="CardBackground" rounded="2xl">
            <CardBody>
              <Stat>
                <Flex align="center" justify="space-between" mb={2}>
                  <StatLabel color="TextSecondary" fontWeight="bold">
                    Commands (24h)
                  </StatLabel>
                  <Icon as={FaTerminal} w={5} h={5} color="green.400" />
                </Flex>
                <StatNumber fontSize="2xl">{commands24h.toLocaleString()}</StatNumber>
                <StatHelpText mb={0} color="TextSecondary" fontSize="xs">
                  Executed recently
                </StatHelpText>
              </Stat>
            </CardBody>
          </Card>

          {/* Commands All-Time */}
          <Card variant="primary" bg="CardBackground" rounded="2xl">
            <CardBody>
              <Stat>
                <Flex align="center" justify="space-between" mb={2}>
                  <StatLabel color="TextSecondary" fontWeight="bold">
                    Commands (All Time)
                  </StatLabel>
                  <Icon as={FaRobot} w={5} h={5} color="orange.400" />
                </Flex>
                <StatNumber fontSize="2xl">{totalCommands.toLocaleString()}</StatNumber>
                <StatHelpText mb={0} color="TextSecondary" fontSize="xs">
                  Total usages recorded
                </StatHelpText>
              </Stat>
            </CardBody>
          </Card>
        </SimpleGrid>
      </Box>

      {/* 2. Danh sách tính năng (Features Grid) */}
      <Flex direction="column" gap={4}>
        <Heading size="md">{t.features}</Heading>
        <SimpleGrid columns={{ base: 1, md: 2, '2xl': 3 }} gap={3}>
          {getFeatures().map((feature) => (
            <FeatureItem
              key={feature.id}
              guild={id}
              feature={feature}
              enabled={info.enabledFeatures?.includes(feature.id) ?? false}
            />
          ))}
        </SimpleGrid>
      </Flex>
    </Flex>
  );
}

function NotJoined({ guild }: { guild: string }) {
  const t = view.useTranslations();

  return (
    <Center flexDirection="column" gap={3} h="full" p={5}>
      <Icon as={BsMailbox} w={50} h={50} />
      <Text fontSize="xl" fontWeight="600">
        {t.error['not found']}
      </Text>
      <Text textAlign="center" color="TextSecondary">
        {t.error['not found description']}
      </Text>
      <Button
        variant="action"
        leftIcon={<FaRobot />}
        px={6}
        as="a"
        href={`${config.inviteUrl}&guild_id=${guild}`}
        target="_blank"
      >
        {t.bn.invite}
      </Button>
    </Center>
  );
}

GuildPage.getLayout = (c) => getGuildLayout({ children: c });
export default GuildPage;