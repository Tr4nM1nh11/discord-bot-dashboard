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
} from '@chakra-ui/react';
import { config } from '@/config/common';
import { NextPageWithLayout } from '@/pages/_app';
import AppLayout from '@/components/layout/app';
import { FaRobot, FaMusic, FaShieldAlt, FaChartLine } from 'react-icons/fa';

const HomePage: NextPageWithLayout = () => {
  return (
    <Stack spacing={8}>
      {/* 1. Banner giới thiệu botm1 */}
      <Box
        p={{ base: 6, md: 10 }}
        rounded="2xl"
        bgGradient="linear(to-r, brand.600, purple.600)"
        color="white"
        shadow="lg"
      >
        <Heading size="xl" mb={3}>
          Level Up Your Discord With BotM1! 🚀
        </Heading>
        <Text fontSize="lg" opacity={0.9} maxW="2xl" mb={6}>
          BotM1 is an all-in-one Discord bot designed to automate, entertain, and manage your community effortlessly.
        </Text>
        <Flex gap={4} flexWrap="wrap">
          <Button
            as="a"
            href={config.inviteUrl}
            target="_blank"
            size="lg"
            colorScheme="whiteAlpha"
            bg="white"
            color="brand.600"
            _hover={{ bg: 'gray.100' }}
          >
            ➕ Add BotM1 to Discord
          </Button>
        </Flex>
      </Box>

      {/* 2. Danh sách tính năng nổi bật (Features Overview) */}
      <Box>
        <Heading size="md" mb={4}>
          ✨ Key Features
        </Heading>
        <SimpleGrid columns={{ base: 1, md: 3 }} gap={5}>
          {/* Feature 1 */}
          <Card variant="primary" p={2}>
            <CardBody as={Stack} spacing={3}>
              <Icon as={FaShieldAlt} w={8} h={8} color="brand.400" />
              <Heading size="sm">Auto Moderation</Heading>
              <Text color="gray.400" fontSize="sm">
                Keep your server safe with automated spam filters, word blacklists, and role management.
              </Text>
            </CardBody>
          </Card>

          {/* Feature 2 */}
          <Card variant="primary" p={2}>
            <CardBody as={Stack} spacing={3}>
              <Icon as={FaMusic} w={8} h={8} color="purple.400" />
              <Heading size="sm">High Quality Music</Heading>
              <Text color="gray.400" fontSize="sm">
                Play seamless music from multiple platforms with custom playlists and audio controls.
              </Text>
            </CardBody>
          </Card>

          {/* Feature 3 */}
          <Card variant="primary" p={2}>
            <CardBody as={Stack} spacing={3}>
              <Icon as={FaChartLine} w={8} h={8} color="green.400" />
              <Heading size="sm">Server Analytics</Heading>
              <Text color="gray.400" fontSize="sm">
                Track member activity, message stats, and server growth in real time.
              </Text>
            </CardBody>
          </Card>
        </SimpleGrid>
      </Box>
    </Stack>
  );
};

// Gắn Layout chung của ứng dụng
HomePage.getLayout = (c) => <AppLayout>{c}</AppLayout>;
export default HomePage;