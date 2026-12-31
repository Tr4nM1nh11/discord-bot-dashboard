import { Button, Card, CardBody, Flex, Heading, Icon, Text } from '@chakra-ui/react';
import Link from 'next/link';
import { useEffect } from 'react';
import { FaLock } from 'react-icons/fa';
import { auth } from '@/config/translations/auth';
import { usePageStore } from '@/stores';
import { LoginButton } from './LoginButton';

/**
 * Hiển thị thay cho nội dung riêng tư khi chưa đăng nhập (không redirect).
 */
export function LoginRequired() {
  const t = auth.useTranslations();
  const setOpen = usePageStore((s) => s.setLoginPromptOpen);

  // LoginModal đăng ký effect đóng modal trước, nên mở ở tick sau
  useEffect(() => {
    const timer = window.setTimeout(() => setOpen(true), 0);
    return () => window.clearTimeout(timer);
  }, [setOpen]);

  return (
    <Card variant="primary" maxW="lg" mx="auto" mt={8} p={8}>
      <CardBody as={Flex} direction="column" align="center" textAlign="center" gap={3}>
        <Icon as={FaLock} w={10} h={10} color="brand.400" />
        <Heading size="md">{t['required title']}</Heading>
        <Text color="TextSecondary">{t['required description']}</Text>
        <Flex gap={3} mt={2} flexWrap="wrap" justify="center">
          <LoginButton />
          <Button as={Link} href="/preview" variant="outline" rounded="full">
            {t['view demo']}
          </Button>
        </Flex>
      </CardBody>
    </Card>
  );
}