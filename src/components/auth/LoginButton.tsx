import { Button, ButtonProps, Icon } from '@chakra-ui/react';
import { useRouter } from 'next/router';
import { BsDiscord } from 'react-icons/bs';
import { auth } from '@/config/translations/auth';

export function LoginButton({ children, ...props }: ButtonProps) {
  const locale = useRouter().locale;
  const t = auth.useTranslations();

  return (
    <Button
      as="a"
      href={`/api/auth/login?locale=${locale ?? 'en'}`}
      leftIcon={<Icon as={BsDiscord} />}
      rounded="full"
      bg="#5865F2"
      color="white"
      _hover={{ bg: '#4752C4' }}
      {...props}
    >
      {children ?? t.login_bn}
    </Button>
  );
}