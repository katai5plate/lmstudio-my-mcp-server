interface FixTweetAPIYouTube {
  type: "video";
  url: string;
  height: number;
  width: number;
  duration: number;
}
interface FixTweetAPIPhoto {
  type: "photo";
  url: string;
  width: number;
  height: number;
  altText?: string;
}
interface FixTweetAPIVideo {
  type: "video" | "gif";
  url: string;
  thumbnail_url: string;
  width: number;
  height: number;
  format: "video/mp4";
}
interface FixTweetAPIMosaic {
  type: "mosaic_photo";
  width: number;
  height: number;
  formats: {
    webp: string;
    jpeg: string;
  };
}
export interface FixTweetAPIMedia {
  all?: (FixTweetAPIPhoto | FixTweetAPIVideo)[];
  external?: FixTweetAPIYouTube[];
  photos?: FixTweetAPIPhoto[];
  videos?: FixTweetAPIVideo[];
  mosaic?: FixTweetAPIMosaic;
}
export interface FixTweetAPITweet {
  id: string;
  url: string;
  text: string;
  created_at: string;
  created_timestamp: number;
  color: string;
  lang: string | null;
  replying_to: string | null;
  replying_to_status: string | null;
  twitter_card: "tweet" | "summary" | "summary_large_image" | "player";
  author: {
    name: string;
    screen_name: string;
    avatar_url?: string;
    avatar_color?: string;
    banner_url?: string;
  };
  source: string;
  likes: number;
  retweets: number;
  replies: number;
  views: number | null;
  quote?: FixTweetAPITweet;
  poll?: {
    choices: {
      label: string;
      count: number;
      percentage: number;
    }[];
    total_votes: number;
    ends_at: string;
    time_left_en: string;
  };
  translation?: {
    text: string;
    source_lang: string;
    target_lang: string;
    source_lang_en: string;
    provider: string;
  };
  media?: FixTweetAPIMedia;
  article?: {
    id: string;
    title: string;
    preview_text: string;
    created_at: string;
    modified_at: string;
    cover_media?: {
      id: string;
      media_id: string;
      media_key: string;
      media_info: {
        __typename: string;
        original_img_url: string;
        original_img_width: number;
        original_img_height: number;
        color_info?: {
          palette: {
            percentage: number;
            rgb: { red: number; green: number; blue: number };
          }[];
        };
      };
    };
    content: {
      blocks: {
        key: string;
        text: string;
        type: string;
        data: Record<string, unknown>;
        entityRanges: { key: number; length: number; offset: number }[];
        inlineStyleRanges: unknown[];
      }[];
      entityMap: {
        key: string;
        value: {
          type: string;
          mutability: string;
          data: Record<string, unknown>;
        };
      }[];
    };
    media_entities: unknown[];
  };
}
export interface FixTweetAPIUser {
  url: string;
  id: string;
  followers: number;
  following: number;
  likes: number;
  tweets: number;
  name: string;
  screen_name: string;
  description: string;
  location: string;
  banner_url?: string;
  avatar_url?: string;
  joined: string;
  birthday?: { day: number; month: number };
  website?: { url: string; display_url: string };
}
export interface FixTweetAPI {
  code: 200 | 401 | 404 | 500;
  message: "OK" | "PRIVATE_TWEET" | "NOT_FOUND" | "API_FAIL";
  tweet?: FixTweetAPITweet;
  user?: FixTweetAPIUser;
}
