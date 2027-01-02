import { IconType } from 'react-icons';
import {
  FaChartLine,
  FaCoins,
  FaDice,
  FaFish,
  FaShieldAlt,
  FaStore,
  FaWrench,
} from 'react-icons/fa';

/**
 * Nội dung trang Feature, viết theo code bot (DiscordBotPy/cogs).
 * Khi thêm/sửa lệnh trong bot, cập nhật file này.
 */
export type BotCommand = {
  name: string;
  /** <bắt buộc> [tuỳ chọn] */
  args?: string;
  description: string;
  aliases?: string[];
  /** quyền cần có trong server */
  requires?: string;
};

export type BotCategory = {
  key: string;
  name: string;
  icon: IconType;
  summary: string;
  howItWorks: string[];
  /** ảnh trong public/popups */
  images: string[];
  commands: BotCommand[];
};

/** Lệnh dùng được cả dạng /lệnh và .lệnh */
export const PREFIX = '.';

const img = (...ids: number[]) => ids.map((id) => `/popups/${id}.png`);

export const categories: BotCategory[] = [
  {
    key: 'leveling',
    name: 'Leveling',
    icon: FaChartLine,
    summary: 'Chat to earn XP, level up and climb the leaderboards.',
    howItWorks: [
      'Every message earns 40 XP, at most once every 5 seconds, up to level 50.',
      'Your profile shows level, rank, coins, tokens, keys and active buffs.',
      'Leaderboards rank XP, coins and tokens, for this server or globally.',
      'A "Member:" voice channel keeps the server member count up to date.',
    ],
    images: img(2),
    commands: [
      {
        name: 'profile',
        args: '[member]',
        description: "View your or another member's profile.",
        aliases: ['stats', 'xp', 'rank', 'balance', 'inventory', 'inv'],
      },
      {
        name: 'leaderboard',
        description: 'View the XP, coin and token leaderboards.',
        aliases: ['top', 'lb', 'coinleaderboard', 'coinlb', 'clb', 'top100clb'],
      },
    ],
  },
  {
    key: 'economy',
    name: 'Economy',
    icon: FaCoins,
    summary: 'Collect coins every day, shop for buffs and open lootboxes.',
    howItWorks: [
      'The daily reward starts from 200 coins and 50 XP, and grows with your streak.',
      'Every 7th day in a row pays a bonus.',
      'A Mystery Lootbox costs 1,500 coins. Check the drop rates with the lootbox command.',
      'Collect 3 Mystery Keys to open the Legendary Chest.',
    ],
    images: img(10, 13),
    commands: [
      { name: 'daily', description: 'Claim your daily coins and XP.' },
      { name: 'shop', description: 'Show the server shop items.' },
      {
        name: 'buy',
        args: '<item>',
        description: "Buy a shop item by ID, or use 'lootbox' to open a Mystery Lootbox.",
      },
      {
        name: 'lootbox',
        description: 'View Mystery Lootbox rewards and drop rates.',
        aliases: ['box', 'loot'],
      },
      { name: 'key', description: 'Check your Mystery Key balance.', aliases: ['keys'] },
      {
        name: 'openchest',
        description: 'Use 3 Mystery Keys to open the Legendary Chest.',
        aliases: ['chest'],
      },
    ],
  },
  {
    key: 'minigames',
    name: 'Minigames',
    icon: FaDice,
    summary: 'Bet your coins on Bau Cua with friends or flip a coin.',
    howItWorks: [
      'Bau Cua opens a shared table for 30 seconds. Press a symbol and enter your bet.',
      'Coinflip pays out your bet amount when you guess right.',
      'These games use coins only, which are part of the bot and not real money.',
    ],
    images: img(5, 6, 7, 16),
    commands: [
      { name: 'baucua', description: 'Open a multiplayer Bau Cua table.' },
      {
        name: 'coinflip',
        args: '<heads|tails> <amount>',
        description: 'Flip a coin and bet your coins.',
        aliases: ['cf'],
      },
    ],
  },
  {
    key: 'fishing',
    name: 'Fishing',
    icon: FaFish,
    summary: 'Craft bait, catch fish and complete your fish index.',
    howItWorks: [
      'Craft bait with coins: up to 5 per hour, about a minute each.',
      'Each cast uses 1 bait. When a fish bites, press "Reel it in!" before it swims away.',
      'Every fish has its own weight, which affects its value. Your bag holds 200 fish.',
      'Rare catches can also give you Mystery Keys.',
    ],
    images: img(3, 4, 12),
    commands: [
      { name: 'craft', description: 'Open the Bait Workshop.', aliases: ['bait'] },
      { name: 'fish', description: 'Cast your line (costs 1 bait).' },
      {
        name: 'fishinventory',
        args: '[member]',
        description: "View your fish bag or another member's.",
        aliases: ['fishinv'],
      },
      {
        name: 'fishindex',
        description: 'Fish encyclopedia: prices, drop rates, weight tiers and 7-day sales.',
        aliases: ['findex'],
      },
      {
        name: 'tokenprices',
        description: 'Show the current token price range of every fish.',
        requires: 'Administrator',
      },
      {
        name: 'tokenroll',
        description: 'Force a market price update (testing).',
        requires: 'Administrator',
      },
      { name: 'tokenaudit', description: 'Audit the token supply.', requires: 'Administrator' },
    ],
  },
  {
    key: 'market',
    name: 'Market',
    icon: FaStore,
    summary: 'Trade fish with other players for tokens.',
    howItWorks: [
      'List a fish for 75% to 200% of its current value. The selling fee is 5%.',
      'You can have 10 open listings. Unsold fish return after 7 days.',
      'Need tokens now? Quick-sell to the NPC for 40% of the current value.',
    ],
    images: img(14, 15),
    commands: [
      {
        name: 'market',
        description: 'Browse the fish market and buy from other players.',
        aliases: ['buyfish', 'mk'],
      },
      {
        name: 'sell',
        description: 'Open your fish bag to list or quick-sell fish.',
        aliases: ['fishbag', 'fbag'],
      },
      {
        name: 'sellfish',
        args: '<fish> <quantity> <price>',
        description: 'List fish directly, with a price per fish in tokens.',
      },
      {
        name: 'unsell',
        description: 'See your listings and take them off the market.',
        aliases: ['mylistings', 'ml', 'mylist'],
      },
      { name: 'trust', args: '[member]', description: "View a member's market Trust Score." },
    ],
  },
  {
    key: 'moderation',
    name: 'Moderation',
    icon: FaShieldAlt,
    summary: 'Timeout, kick and ban members with simple commands.',
    howItWorks: [
      'Each command needs the matching Discord permission.',
      'Kick and ban refuse targets whose role is equal to or higher than yours.',
    ],
    images: [],
    commands: [
      {
        name: 'mute',
        args: '<member> [minutes]',
        description: 'Timeout a member (5 minutes by default).',
        requires: 'Moderate Members',
      },
      {
        name: 'unmute',
        args: '<member>',
        description: 'Remove a timeout.',
        requires: 'Moderate Members',
      },
      {
        name: 'kick',
        args: '<member> [reason]',
        description: 'Kick a member from the server.',
        requires: 'Kick Members',
      },
      {
        name: 'ban',
        args: '<member> [reason]',
        description: 'Ban a member from the server.',
        requires: 'Ban Members',
      },
    ],
  },
  {
    key: 'others',
    name: 'Fun & Utility',
    icon: FaWrench,
    summary: 'Memes, random answers, a calculator and other handy tools.',
    howItWorks: ['A random meme, gif or video costs 100 coins.'],
    images: img(1, 17, 8),
    commands: [
      {
        name: 'help',
        args: '[command]',
        description: 'Browse all commands inside Discord.',
      },
      { name: 'meme', description: 'Get a random meme, gif or video (costs 100 coins).' },
      {
        name: 'ask',
        args: '<question>',
        description: 'Ask anything and get a random (and questionable) answer.',
        aliases: ['8ball'],
      },
      {
        name: 'calc',
        args: '<expression>',
        description: 'Calculate a math expression, such as 2+3*4.',
      },
      { name: 'avatar', args: '[member]', description: "View your or someone else's avatar." },
      { name: 'ping', description: "Check the bot's latency." },
      { name: 'vote', description: 'Vote for BotM1.' },
    ],
  },
];

export const totalCommands = categories.reduce((sum, c) => sum + c.commands.length, 0);