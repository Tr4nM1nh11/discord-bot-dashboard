import { Box, Flex } from '@chakra-ui/react';
import { ReactNode } from 'react';
import { useSelfUserQuery } from '@/api/hooks';
import { LoginModal } from '@/components/auth/LoginModal';
import { LoginRequired } from '@/components/auth/LoginRequired';
import { LoadingPanel } from '@/components/panel/LoadingPanel';
import { QueryStatus } from '@/components/panel/QueryPanel';
import { useSession } from '@/utils/auth/hooks';
import { AppBackground } from './AppBackground';
import { TopNavbar } from './TopNavbar';

/**
 * Khung chung: nền mờ + navbar nổi + nội dung. Dùng trực tiếp cho trang công khai.
 */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <Flex direction="column" minH="100%" pos="relative" isolation="isolate">
      <AppBackground />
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
      <LoginModal />
    </Flex>
  );
}

type Props = {
  children: ReactNode;
  subnav?: ReactNode;
  /** true: trang tự xử lý trạng thái chưa đăng nhập (preview) */
  allowGuest?: boolean;
};

/**
 * Khung cho trang dashboard: nội dung riêng tư chỉ render khi đã đăng nhập và tải xong user.
 */
export default function AppLayout({ children, subnav, allowGuest }: Props) {
  const { status } = useSession();

  return (
    <SiteShell>
      {status === 'loading' ? (
        <LoadingPanel minH="50vh" />
      ) : status === 'unauthenticated' ? (
        allowGuest ? (
          <Box flex={1}>{children}</Box>
        ) : (
          <LoginRequired />
        )
      ) : (
        <UserContent subnav={subnav}>{children}</UserContent>
      )}
    </SiteShell>
  );
}

function UserContent({ children, subnav }: { children: ReactNode; subnav?: ReactNode }) {
  const query = useSelfUserQuery();

  return (
    <>
      {subnav}
      <QueryStatus
        query={query}
        loading={<LoadingPanel minH="50vh" />}
        error="Failed to load user info"
      >
        <Box flex={1}>{children}</Box>
      </QueryStatus>
    </>
  );
}