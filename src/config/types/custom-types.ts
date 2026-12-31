/***
 * Custom types that should be configured by developer
 ***/

import { z } from 'zod';
import { GuildInfo } from './types';

/**
 * Metadata server do bot trả về. Mọi trường đều có thể thiếu/null
 * (bot bản cũ, hoặc bot chưa tải đủ member), UI sẽ hiển thị N/A.
 */
type Count = number | null;

export type GuildSnapshot = {
  createdAt?: string | null;
  members?: { total?: Count; humans?: Count; bots?: Count; online?: Count };
  channels?: { total?: Count; text?: Count; forum?: Count; voice?: Count };
  roles?: { total?: Count; managed?: Count; hoisted?: Count; colored?: Count };
  expressions?: {
    static?: Count;
    animated?: Count;
    stickers?: Count;
    emojiLimit?: Count;
    stickerLimit?: Count;
  };
  boost?: { count?: Count; tier?: Count; boosters?: Count; uploadLimit?: Count };
  security?: {
    verificationLevel?: string | null;
    mfaRequired?: boolean | null;
    contentFilter?: string | null;
    notifications?: string | null;
  };
};

export type CustomGuildInfo = GuildInfo & {
  id?: string;
  name?: string;
  icon?: string | null;
  description?: string | null;
  memberCount?: number | null;
  snapshot?: GuildSnapshot;
};

/**
 * Define feature ids and it's option types
 */
export type CustomFeatures = {
  music: {};
  gaming: {};
  'reaction-role': {};
  meme: {};
  'welcome-message': WelcomeMessageFeature;
};

/** example only */
export type WelcomeMessageFeature = {
  channel?: string;
  message: string;
};

export const memeFeatureSchema = z.object({
  channel: z.string().optional(),
  source: z.enum(['youtube', 'twitter', 'discord']).optional(),
});

export type MemeFeature = z.infer<typeof memeFeatureSchema>;