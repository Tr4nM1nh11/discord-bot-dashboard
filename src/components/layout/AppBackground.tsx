import { Box } from '@chakra-ui/react';

/** Đổi ảnh nền: thay file trong public/ (hoặc sửa đường dẫn ở đây) */
const BACKGROUND_IMAGE = '/bg-dashboard.jpg';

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
        filter="blur(10px)"
      />
      <Box
        pos="absolute"
        inset={0}
        bg="rgba(244, 247, 254, 0.86)"
        _dark={{ bg: 'rgba(13, 14, 34, 0.8)' }}
      />
    </Box>
  );
}