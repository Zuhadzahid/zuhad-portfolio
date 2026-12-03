import {
  BlueskyIcon,
  DailyDotDevIcon,
  DiscordIcon,
  GitHubIcon,
  LinkedInIcon,
  MediumIcon,
  RedditIcon,
  SubstackIcon,
  XIcon,
  YouTubeIcon,
} from "@/components/icons"
import type { SocialName } from "@/features/portfolio/data/social-links"

/**
 * Presentation binding for social profiles. Kept separate from the social
 * data so the data layer stays JSX-free. Keyed by `SocialName` so it stays
 * exhaustive with the registry.
 */
export const SOCIAL_ICONS: Record<SocialName, React.JSX.Element> = {
  github: <GitHubIcon />,
  x: <XIcon />,
  bluesky: <BlueskyIcon />,
  youtube: <YouTubeIcon />,
  reddit: <RedditIcon />,
  discord: <DiscordIcon />,
  linkedin: <LinkedInIcon />,
  dailydotdev: <DailyDotDevIcon />,
  medium: <MediumIcon />,
  substack: <SubstackIcon />,
}
