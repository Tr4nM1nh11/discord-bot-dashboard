import { Box, Flex, Text } from '@chakra-ui/react';
import { BotStats } from '@/api/stats';

function BigNumber({ value, label }: { value: number; label: string }) {
  return (
    <Box>
      <Text fontSize={{ base: '5xl', md: '6xl' }} fontWeight="800" lineHeight="1.1">
        {value.toLocaleString('en-US')}
      </Text>
      <Text fontSize={{ base: 'xl', md: '2xl' }} fontWeight="700" color="TextSecondary">
        {label}
      </Text>
    </Box>
  );
}

/** Chỉ hiện khi /stats trả về số thật */
export function HeroStats({ stats }: { stats: BotStats }) {
  const { servers, members } = stats;
  if (servers == null && members == null) return null;

  return (
    <Box
      pt={6}
      borderTop="1px solid"
      borderColor="blackAlpha.200"
      _dark={{ borderColor: 'whiteAlpha.200' }}
    >
      <Text
        mb={3}
        fontSize="sm"
        fontWeight="700"
        letterSpacing="widest"
        textTransform="uppercase"
        color="brand.500"
        _dark={{ color: 'brand.200' }}
      >
        Trusted by Discord communities
      </Text>
      <Flex gap={{ base: 8, md: 16 }} flexWrap="wrap">
        {servers != null && <BigNumber value={servers} label="Servers" />}
        {members != null && <BigNumber value={members} label="Members" />}
      </Flex>
    </Box>
  );
}