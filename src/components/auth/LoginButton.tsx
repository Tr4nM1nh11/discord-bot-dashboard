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
      bg="brand.400"
      color="white"
      _hover={{ bg: 'brand.500' }}
      {...props}
    >
      {children ?? t.login_bn}
    </Button>
  );
}