import { Button, Card, CardBody, Heading, Icon, SimpleGrid, Stack, Text } from '@chakra-ui/react';
import Link from 'next/link';
import { FaServer, FaMusic, FaShieldAlt } from 'react-icons/fa';
import { InfoPage } from '@/components/InfoPage';
import { SiteShell } from '@/components/layout/app';
import { NextPageWithLayout } from '@/pages/_app';

const features = [
  {
    icon: FaShieldAlt,
    title: 'Auto Moderation',
    text: 'Keep your server safe with automated spam filters, word blacklists, and role management.',
  },
  {
    icon: FaMusic,
    title: 'High Quality Music',
    text: 'Play seamless music from multiple platforms with custom playlists and audio controls.',
  },
  {
    icon: FaServer,
    title: 'Server Overview',
    text: 'See members, channels, roles, emojis, boosts and security settings at a glance.',
  },
];

const FeaturePage: NextPageWithLayout = () => {
  return (
    <InfoPage title="Features" description="What BotM1 can do for your community.">
      <Button as={Link} href="/preview" variant="action" rounded="full" px={6}>
        View dashboard demo
      </Button>
      <SimpleGrid columns={{ base: 1, md: 3 }} gap={5} w="full">
        {features.map((f) => (
          <Card key={f.title} variant="primary" p={5}>
            <CardBody as={Stack} spacing={3} align="center">
              <Icon as={f.icon} w={8} h={8} color="brand.400" />
              <Heading size="sm">{f.title}</Heading>
              <Text color="TextSecondary" fontSize="sm">
                {f.text}
              </Text>
            </CardBody>
          </Card>
        ))}
      </SimpleGrid>
    </InfoPage>
  );
};

FeaturePage.getLayout = (c) => <SiteShell>{c}</SiteShell>;
export default FeaturePage;