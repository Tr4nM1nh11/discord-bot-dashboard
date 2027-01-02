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

  // Không khai báo imageColumns thì chia xen kẽ: ảnh 1 trái, ảnh 2 phải, ...
  const columns = category.imageColumns ?? [
    category.images.filter((_, i) => i % 2 === 0),
    category.images.filter((_, i) => i % 2 === 1),
  ];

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

      <Box>
        <Heading size="md" mb={4}>
          Commands
        </Heading>
        {/* key: đổi nhóm thì xoá nội dung ô tìm kiếm */}
        <CommandList key={category.key} categories={[category]} />
      </Box>

      {columns.some((column) => column.length > 0) && (
        <Box>
          <Heading size="md" mb={4}>
            See it in Discord
          </Heading>
          <Flex direction={{ base: 'column', md: 'row' }} align="flex-start" gap={4}>
            {columns.map((column, c) => (
              <Flex key={c} direction="column" gap={4} flex={1} w="full" minW={0}>
                {column.map((src) => (
                  <Image
                    key={src}
                    src={src}
                    alt={`${category.name} screenshot`}
                    loading="lazy"
                    w="full"
                    rounded="xl"
                  />
                ))}
              </Flex>
            ))}
          </Flex>
        </Box>
      )}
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