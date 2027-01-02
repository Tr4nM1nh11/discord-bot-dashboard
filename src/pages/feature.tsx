import { Box, Button, Card, Flex, Heading, Icon, SimpleGrid, Text } from '@chakra-ui/react';
import Link from 'next/link';
import { SiteShell } from '@/components/layout/app';
import { CommandList } from '@/components/showcase/CommandList';
import { categories, PREFIX, totalCommands } from '@/config/bot-commands';
import { NextPageWithLayout } from '@/pages/_app';

const FeaturePage: NextPageWithLayout = () => {
  return (
    <Flex direction="column" gap={10}>
      <Flex direction="column" align="center" textAlign="center" gap={3}>
        <Heading size="xl">Features</Heading>
        <Text color="TextSecondary" fontSize="lg" maxW="xl">
          {totalCommands} commands for leveling, economy, games, fishing, trading and moderation.
          Use them as /command or {PREFIX}command.
        </Text>
        <Button as={Link} href="/preview" variant="action" px={6} mt={2}>
          View dashboard demo
        </Button>
      </Flex>

      <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} gap={4}>
        {categories.map((category) => (
          <Card
            key={category.key}
            as={Link}
            href={`/feature/${category.key}`}
            variant="primary"
            p={5}
            _hover={{ transform: 'translateY(-4px)', borderColor: 'brand.300' }}
          >
            <Icon as={category.icon} w={7} h={7} color="brand.300" mb={3} />
            <Heading size="sm" mb={2}>
              {category.name}
            </Heading>
            <Text fontSize="sm" color="TextSecondary" flex={1}>
              {category.summary}
            </Text>
            <Text mt={3} fontSize="sm" fontWeight="700" color="brand.200">
              {category.commands.length} commands →
            </Text>
          </Card>
        ))}
      </SimpleGrid>

      <Box>
        <Heading size="md" mb={4}>
          All commands
        </Heading>
        <CommandList categories={categories} />
      </Box>
    </Flex>
  );
};

FeaturePage.getLayout = (c) => <SiteShell>{c}</SiteShell>;
export default FeaturePage;