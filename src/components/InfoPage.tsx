import { Box, Button, Heading, Stack, Text } from '@chakra-ui/react';
import Link from 'next/link';
import { ReactNode } from 'react';

export function InfoPage({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <Stack spacing={8} align="center" textAlign="center" py={{ base: 6, md: 12 }}>
      <Box>
        <Heading size="xl" mb={3}>
          {title}
        </Heading>
        <Text color="TextSecondary" fontSize="lg" maxW="xl">
          {description}
        </Text>
      </Box>
      {children}
      <Button as={Link} href="/user/home" rounded="full" variant="outline">
        Back to home
      </Button>
    </Stack>
  );
}
