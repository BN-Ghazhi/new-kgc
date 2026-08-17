import {
  FacebookIcon,
  InstagramIcon,
  YoutubeIcon,
  TwitterIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "@/components/ui/SocialIcons";
import type { SocialLink } from "@/types";
import { cn } from "@/lib/utils";

const iconMap: Record<SocialLink["platform"], React.ComponentType<{ className?: string }>> = {
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  youtube: YoutubeIcon,
  twitter: TwitterIcon,
  tiktok: TikTokIcon,
  whatsapp: WhatsAppIcon,
};

export default function SocialLinks({
  links,
  className,
  variant = "dark",
}: {
  links: SocialLink[];
  className?: string;
  /** "dark" for use on dark backgrounds (default), "light" for use on white/light backgrounds */
  variant?: "dark" | "light";
}) {
  return (
    <ul className={cn("flex items-center gap-3", className ?? undefined)}>
      {links.map((link) => {
        const Icon = iconMap[link.platform];
        return (
          <li key={link.platform}>
            <a
              href={link.url}
              aria-label={link.label}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-full border transition-colors hover:border-secondary hover:text-secondary",
                variant === "dark"
                  ? "border-white/20 text-white"
                  : "border-primary/20 text-primary"
              )}
            >
              <Icon className="h-4 w-4" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
