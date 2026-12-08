import {
  Avatar,
  Button,
  Menu,
  MenuButton,
  MenuDivider,
  MenuItem,
  MenuList,
  SkeletonCircle,
  Text,
} from '@chakra-ui/react';
import Link from 'next/link';
import { BsDiscord } from 'react-icons/bs';
import { avatarUrl } from '@/api/discord';
import { useSelfUserQuery } from '@/api/hooks';
import { common } from '@/config/translations/common';
import { useLogoutMutation, useSession } from '@/utils/auth/hooks';

const itemStyle = {
  rounded: 'lg',
  fontSize: 'sm',
  _hover: { bg: 'blackAlpha.100', _dark: { bg: 'whiteAlpha.100' } },
};

/**
 * Nút Đăng nhập hoặc Avatar + tên user.
 * Không bao giờ đọc `user.username` khi user chưa tải xong (lúc build/prerender user là undefined).
 */
export function UserMenu(_props: {
  /** không còn dùng; giữ lại vì navbar/index.tsx cũ vẫn truyền vào */
  color?: string;
  shadow?: string;
  bg?: string;
}) {
  const { status } = useSession();
  const { data: user, isError } = useSelfUserQuery();
  const logout = useLogoutMutation();
  const t = common.useTranslations();

  if (status === 'unauthenticated' || isError) {
    return (
      <Button
        as={Link}
        href="/auth/signin"
        variant="ghost"
        rounded="full"
        size="sm"
        leftIcon={<BsDiscord />}
      >
        Login
      </Button>
    );
  }

  if (user == null) return <SkeletonCircle size="9" />;

  return (
    <Menu placement="bottom-end">
      <MenuButton as={Button} variant="ghost" rounded="full" px={1} aria-label="User menu">
        <Avatar size="sm" name={user.username} src={avatarUrl(user)} />
        <Text
          as="span"
          display={{ base: 'none', md: 'inline' }}
          mx={2}
          fontSize="sm"
          fontWeight="600"
          verticalAlign="middle"
        >
          {user.username}
        </Text>
      </MenuButton>
      <MenuList bg="CardBackground" boxShadow="xl" rounded="2xl" p={2}>
        <MenuItem as={Link} href="/user/profile" {...itemStyle}>
          {t.profile}
        </MenuItem>
        <MenuItem as={Link} href="/user/servers" {...itemStyle}>
          Servers
        </MenuItem>
        <MenuItem as={Link} href="/user/guide" {...itemStyle}>
          How to Use
        </MenuItem>
        <MenuDivider />
        <MenuItem {...itemStyle} color="red.400" onClick={() => logout.mutate()}>
          {t.logout}
        </MenuItem>
      </MenuList>
    </Menu>
  );
}
