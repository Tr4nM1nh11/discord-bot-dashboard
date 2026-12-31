import {
  Heading,
  Box,
  Stack,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
  Badge,
  Text,
} from '@chakra-ui/react';
import { NextPageWithLayout } from '@/pages/_app';
import { SiteShell } from '@/components/layout/app';

const GuidePage: NextPageWithLayout = () => {
  return (
    <Stack spacing={6}>
      <Box>
        <Heading size="lg" mb={2}>
          📖 How to Use BotM1
        </Heading>
        <Text color="TextSecondary">
          Learn how to interact with BotM1 and set it up for your server.
        </Text>
      </Box>

      <Accordion allowToggle rounded="2xl" border="1px solid" borderColor="whiteAlpha.200">
        <AccordionItem border="none">
          <h2>
            <AccordionButton>
              <Box as="span" flex="1" textAlign="left" fontWeight="bold">
                ⚡ How do I run commands?
              </Box>
              <AccordionIcon />
            </AccordionButton>
          </h2>
          <AccordionPanel pb={4} color="TextSecondary">
            Type <Badge colorScheme="purple">/</Badge> in your Discord chat to see all commands. For
            example, type <Badge colorScheme="brand">/help</Badge> to view the command list.
          </AccordionPanel>
        </AccordionItem>

        <AccordionItem border="none">
          <h2>
            <AccordionButton>
              <Box as="span" flex="1" textAlign="left" fontWeight="bold">
                🛡️ How do I configure my server?
              </Box>
              <AccordionIcon />
            </AccordionButton>
          </h2>
          <AccordionPanel pb={4} color="TextSecondary">
            Go to the <strong>Dashboard</strong> tab in the top menu, select your server, and start
            modifying settings like AutoMod, Welcome Messages, and Music.
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </Stack>
  );
};

GuidePage.getLayout = (c) => <SiteShell>{c}</SiteShell>;
export default GuidePage;