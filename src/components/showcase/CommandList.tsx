import {
  Badge,
  Box,
  Button,
  Card,
  Code,
  Flex,
  IconButton,
  Input,
  InputGroup,
  InputLeftElement,
  Text,
  useClipboard,
} from '@chakra-ui/react';
import { useState } from 'react';
import { FaCheck, FaRegCopy, FaSearch } from 'react-icons/fa';
import { BotCategory, BotCommand, PREFIX } from '@/config/bot-commands';

/** "/fish", ".fish" và "fish" cho cùng kết quả */
const normalize = (text: string) => text.trim().toLowerCase().replace(/^[./]/, '');

function matches(command: BotCommand, query: string) {
  return [command.name, command.description, ...(command.aliases ?? [])].some((text) =>
    text.toLowerCase().includes(query),
  );
}

/**
 * Danh sách lệnh có ô tìm kiếm. Truyền nhiều nhóm thì có thêm nút lọc theo nhóm.
 */
export function CommandList({ categories }: { categories: BotCategory[] }) {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const query = normalize(search);

  const rows = categories
    .filter((category) => selected == null || category.key === selected)
    .flatMap((category) => category.commands.map((command) => ({ category, command })))
    .filter(({ command }) => matches(command, query));

  return (
    <Flex direction="column" gap={4}>
      <InputGroup>
        <InputLeftElement pointerEvents="none" color="TextSecondary">
          <FaSearch />
        </InputLeftElement>
        <Input
          aria-label="Search commands"
          placeholder="Search commands, e.g. fish or daily"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          bg="CardBackground"
          color="TextPrimary"
          rounded="full"
        />
      </InputGroup>

      {categories.length > 1 && (
        <Flex gap={2} flexWrap="wrap">
          <Filter active={selected == null} onClick={() => setSelected(null)}>
            All
          </Filter>
          {categories.map((category) => (
            <Filter
              key={category.key}
              active={selected === category.key}
              onClick={() => setSelected(category.key)}
            >
              {category.name}
            </Filter>
          ))}
        </Flex>
      )}

      {rows.length === 0 ? (
        <Text color="TextSecondary" textAlign="center" py={6}>
          No command matches your search.
        </Text>
      ) : (
        <Card variant="primary" px={{ base: 4, md: 5 }} py={1}>
          {rows.map(({ category, command }, i) => (
            <CommandRow
              key={command.name}
              command={command}
              category={categories.length > 1 ? category.name : undefined}
              divider={i > 0}
            />
          ))}
        </Card>
      )}
    </Flex>
  );
}

function Filter({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <Button
      size="sm"
      rounded="full"
      aria-pressed={active}
      bg={active ? 'Brand' : 'CardBackground'}
      color={active ? 'white' : 'TextPrimary'}
      _hover={{ opacity: 0.85 }}
      onClick={onClick}
    >
      {children}
    </Button>
  );
}

function CommandRow({
  command,
  category,
  divider,
}: {
  command: BotCommand;
  category?: string;
  divider: boolean;
}) {
  const { onCopy, hasCopied } = useClipboard(`${PREFIX}${command.name}`);

  return (
    <Flex
      align="center"
      gap={3}
      py={3}
      borderTop={divider ? '1px solid' : undefined}
      borderColor="whiteAlpha.100"
    >
      <Box flex={1} minW={0}>
        <Flex align="center" gap={2} flexWrap="wrap">
          <Code rounded="md" px={2} fontWeight="700" wordBreak="break-word">
            /{command.name}
            {command.args ? ` ${command.args}` : ''}
          </Code>
          {category != null && <Badge colorScheme="brand">{category}</Badge>}
          {command.requires != null && <Badge colorScheme="orange">{command.requires}</Badge>}
        </Flex>
        <Text mt={1} fontSize="sm" color="TextSecondary">
          {command.description}
        </Text>
        {command.aliases != null && (
          <Text fontSize="xs" color="TextSecondary" opacity={0.8}>
            Aliases: {command.aliases.map((alias) => PREFIX + alias).join(', ')}
          </Text>
        )}
      </Box>
      <IconButton
        aria-label={`Copy ${PREFIX}${command.name}`}
        size="sm"
        rounded="full"
        variant="ghost"
        icon={hasCopied ? <FaCheck /> : <FaRegCopy />}
        onClick={onCopy}
      />
    </Flex>
  );
}