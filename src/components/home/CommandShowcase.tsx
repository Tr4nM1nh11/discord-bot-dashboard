import { Box, Image } from '@chakra-ui/react';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const CARD_HEIGHT = 260;
const CARD_STEP = 280;

// Vị trí và góc nghiêng của 2 ô, từ trên xuống
const SLOTS = [
  { x: '0%', y: 0, rotate: -2 },
  { x: '10%', y: CARD_STEP, rotate: 2 },
];

export function CommandShowcase({ images }: { images: string[] }) {
  const [step, setStep] = useState(0);
  const count = images.length;

  useEffect(() => {
    // Chỉ có 1 ảnh hoặc người dùng tắt chuyển động thì giữ yên
    if (count < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => setStep((s) => s + 1), 3500);
    return () => window.clearInterval(timer);
  }, [count]);

  if (count === 0) return null;

  return (
    <Box aria-hidden p={2} overflow="hidden">
      <Box pos="relative" h="540px">
        <AnimatePresence initial={false}>
          {SLOTS.slice(0, count).map((slot, i) => {
            const id = step + i;

            return (
              <motion.div
                key={id}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '90%',
                  height: CARD_HEIGHT,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                initial={{ ...slot, y: slot.y + 40, opacity: 0, scale: 0.95 }}
                animate={{ ...slot, opacity: 1, scale: 1 }}
                exit={{ y: -40, opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.7, ease: 'easeInOut' }}
              >
                <Image
                  src={images[id % count]}
                  alt=""
                  maxW="100%"
                  maxH="100%"
                  rounded="xl"
                  border="4px solid"
                  borderColor="white"
                  boxShadow="0 18px 40px rgba(20, 22, 60, 0.35)"
                  _dark={{ borderColor: '#C9CEF0' }}
                />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </Box>
    </Box>
  );
}