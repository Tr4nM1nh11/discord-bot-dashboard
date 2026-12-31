import { Box, Center, Flex, Text } from '@chakra-ui/layout';
import { Button, ButtonGroup, Card, CardBody, CardFooter } from '@chakra-ui/react';
import { IdFeature } from '@/utils/common';
import { IoOpen, IoOptions } from 'react-icons/io5';
import { useEnableFeatureMutation } from '@/api/hooks';
import { guild as view } from '@/config/translations/guild';
import Router from 'next/router';
import { usePageStore } from '@/stores';
import { useSession } from '@/utils/auth/hooks';

export function FeatureItem({
  guild,
  feature,
  enabled,
}: {
  guild: string;
  feature: IdFeature;
  enabled: boolean;
}) {
  const t = view.useTranslations();
  const mutation = useEnableFeatureMutation();
  const { status } = useSession();
  const promptLogin = usePageStore((s) => s.setLoginPromptOpen);

  const requireLogin = (action: () => void) => () => {
    if (status !== 'authenticated') return promptLogin(true);
    action();
  };

  return (
    <Card variant="primary">
      <CardBody as={Flex} direction="row" gap={3}>
        <Center
          bg={enabled ? 'Brand' : 'brandAlpha.100'}
          color={enabled ? 'white' : 'brand.500'}
          rounded="xl"
          w="50px"
          h="50px"
          fontSize="3xl"
          _dark={{
            color: enabled ? 'white' : 'brand.200',
          }}
        >
          {feature.icon}
        </Center>
        <Box flex={1}>
          <Text fontSize={{ base: '16px', md: 'lg' }} fontWeight="600">
            {feature.name}
          </Text>
          <Text fontSize={{ base: 'sm', md: 'md' }} color="TextSecondary">
            {feature.description}
          </Text>
        </Box>
      </CardBody>
      <CardFooter as={ButtonGroup} mt={3}>
        <Button
          size={{ base: 'sm', md: 'md' }}
          disabled={mutation.isLoading}
          {...(enabled
            ? {
                variant: 'action',
                rounded: '2xl',
                leftIcon: <IoOptions />,
                onClick: requireLogin(() => Router.push(`/guilds/${guild}/features/${feature.id}`)),
                children: t.bn['config feature'],
              }
            : {
                leftIcon: <IoOpen />,
                onClick: requireLogin(() =>
                  mutation.mutate({ enabled: true, guild, feature: feature.id }),
                ),
                children: t.bn['enable feature'],
              })}
        />
      </CardFooter>
    </Card>
  );
}