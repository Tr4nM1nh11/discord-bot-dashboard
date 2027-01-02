import {
  Box,
  Button,
  Card,
  Flex,
  Heading,
  Icon,
  Image,
  ListItem,
  UnorderedList,
  Text,
} from '@chakra-ui/react';
import { GetStaticPaths, GetStaticProps } from 'next';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { FaChevronLeft } from 'react-icons/fa';
import { SiteShell } from '@/components/layout/app';
import { CommandList } from '@/components/showcase/CommandList';
import { categories } from '@/config/bot-commands';
import { NextPageWithLayout } from '@/pages/_app';

const CategoryPage: NextPageWithLayout = () => {
  const key = useRouter().query.category;
  const category = categories.find((c) => c.key === key);

  if (category == null) return null;

  return (
    <Flex direction="column" gap={8}>
      <Box>
        <Button
          as={Link}
          href="/feature"
          size="sm"
          rounded="full"
          leftIcon={<FaChevronLeft />}
          mb={4}
        >
          All features
        </Button>
        <Flex align="center" gap={3}>
          <Icon as={category.icon} w={9} h={9} color="brand.300" />
          <Heading size="xl">{category.name}</Heading>
        </Flex>
        <Text mt={2} fontSize="lg" color="TextSecondary">
          {category.summary}
        </Text>
      </Box>

      <Card variant="primary" p={5}>
        <Heading size="md" mb={3}>
          How it works
        </Heading>
        <UnorderedList spacing={2} color="TextSecondary">
          {category.howItWorks.map((line) => (
            <ListItem key={line}>{line}</ListItem>
          ))}
        </UnorderedList>
      </Card>

      {category.images.length > 0 && (
        <Box>
          <Heading size="md" mb={4}>
            See it in Discord
          </Heading>
          {/* Xếp kiểu cột vì ảnh chụp có chiều cao khác nhau */}
          <Box sx={{ columnCount: [1, 2], columnGap: '16px' }}>
            {category.images.map((src, i) => (
              <Image
                key={src}
                src={src}
                alt={`${category.name} screenshot ${i + 1}`}
                loading="lazy"
                maxW="100%"
                rounded="xl"
                mb={4}
                sx={{ breakInside: 'avoid' }}
              />
            ))}
          </Box>
        </Box>
      )}

      <Box>
        <Heading size="md" mb={4}>
          Commands
        </Heading>
        {/* key: đổi nhóm thì xoá nội dung ô tìm kiếm */}
        <CommandList key={category.key} categories={[category]} />
      </Box>
    </Flex>
  );
};

CategoryPage.getLayout = (c) => <SiteShell>{c}</SiteShell>;
export default CategoryPage;

export const getStaticPaths: GetStaticPaths = async ({ locales }) => ({
  paths: (locales ?? ['en']).flatMap((locale) =>
    categories.map((category) => ({ params: { category: category.key }, locale })),
  ),
  fallback: false,
});

export const getStaticProps: GetStaticProps = async () => ({ props: {} });