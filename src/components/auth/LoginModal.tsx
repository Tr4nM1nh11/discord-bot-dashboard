import {
  Button,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Text,
} from '@chakra-ui/react';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { auth } from '@/config/translations/auth';
import { usePageStore } from '@/stores';
import { LoginButton } from './LoginButton';

export function LoginModal() {
  const t = auth.useTranslations();
  const { asPath } = useRouter();
  const [isOpen, setOpen] = usePageStore((s) => [s.loginPromptOpen, s.setLoginPromptOpen]);
  const close = () => setOpen(false);

  // Đổi trang thì đóng modal
  useEffect(() => {
    setOpen(false);
  }, [asPath, setOpen]);

  return (
    <Modal isOpen={isOpen} onClose={close} isCentered>
      <ModalOverlay backdropFilter="blur(4px)" />
      <ModalContent mx={4} rounded="2xl" bg="CardBackground">
        <ModalHeader>{t['required title']}</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <Text color="TextSecondary">{t['required description']}</Text>
        </ModalBody>
        <ModalFooter gap={3} flexWrap="wrap">
          <Button variant="ghost" rounded="full" onClick={close}>
            {t.later}
          </Button>
          <LoginButton />
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}