import { Box } from '@chakra-ui/react';
import { glass } from '@/theme/colors';

/** Đổi ảnh nền: thay file trong public/ (hoặc sửa đường dẫn ở đây) */
const BACKGROUND_IMAGE = '/bg-dashboard.jpg';

/** Độ mờ của ảnh: 0 = nét hoàn toàn, số càng lớn càng mờ */
const BLUR = '2.25px';

/**
 * Ảnh nền mờ + lớp phủ bán trong suốt, cố định theo viewport.
 * Phần tử cha cần `position="relative"` và `isolation="isolate"`.
 * Dùng position fixed thay vì background-attachment: fixed (lỗi trên iOS).
 */
export function AppBackground() {
  return (
    <Box aria-hidden pos="fixed" inset={0} zIndex={-1} overflow="hidden" pointerEvents="none">
      <Box
        pos="absolute"
        inset="-24px"
        bgImage={`url(${BACKGROUND_IMAGE})`}
        bgSize="cover"
        bgPosition="center"
        filter={`blur(${BLUR})`}
      />
      <Box pos="absolute" inset={0} bg={glass.overlayLight} _dark={{ bg: glass.overlayDark }} />
    </Box>
  );
}