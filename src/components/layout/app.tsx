import { Box, Flex } from '@chakra-ui/react';
import { ReactNode } from 'react';
import { useSelfUserQuery } from '@/api/hooks';
import { LoadingPanel } from '@/components/panel/LoadingPanel';
import { QueryStatus } from '@/components/panel/QueryPanel';
import { TopNavbar } from './TopNavbar';

/**
 * Khung chung: navbar nổi + nội dung. Dùng trực tiếp cho trang công khai.
 */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <Flex direction="column" minH="100%" bg="MainBackground">
      <TopNavbar />
      <Flex
        as="main"
        direction="column"
        flex={1}
        w="full"
        maxW="1200px"
        mx="auto"
        px={{ base: 4, md: 6 }}
        py={{ base: 6, md: 10 }}
      >
        {children}
      </Flex>
    </Flex>
  );
}

/**
 * Khung cho trang cần đăng nhập: chỉ render nội dung khi đã tải xong user.
 */
export default function AppLayout({
  children,
  subnav,
}: {
  children: ReactNode;
  subnav?: ReactNode;
}) {
  const query = useSelfUserQuery();

  return (
    <SiteShell>
      {subnav}
      <QueryStatus
        query={query}
        loading={<LoadingPanel minH="50vh" />}
        error="Failed to load user info"
      >
        <Box flex={1}>{children}</Box>
      </QueryStatus>
    </SiteShell>
  );
}
