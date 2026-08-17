import Button from "@/components/ui/Button";
import { FacebookIcon, YoutubeIcon } from "@/components/ui/SocialIcons";
import { sermonPlatforms } from "@/data/sermons";

/**
 * A compact pair of buttons linking to the verified YouTube and Facebook
 * sermon archives. Used on the homepage, Watch Live page, and as part of
 * the Sermons page empty state.
 */
export default function SermonArchiveLinks({
  variant = "primary",
}: {
  variant?: "primary" | "secondary";
}) {
  return (
    <div className="flex flex-wrap gap-4">
      <Button
        href={sermonPlatforms.youtube.url}
        target="_blank"
        rel="noopener noreferrer"
        variant={variant}
        icon={<YoutubeIcon className="h-4 w-4" />}
        aria-label="Watch Kingdom Grace Chapel sermons on YouTube"
      >
        Watch on YouTube
      </Button>
      <Button
        href={sermonPlatforms.facebook.url}
        target="_blank"
        rel="noopener noreferrer"
        variant={variant === "primary" ? "secondary" : "primary"}
        icon={<FacebookIcon className="h-4 w-4" />}
        aria-label="Watch Kingdom Grace Chapel sermons on Facebook"
      >
        Watch on Facebook
      </Button>
    </div>
  );
}
