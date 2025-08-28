import Image from "next/image";
import { createAvatar } from "@dicebear/core";
import { lorelei } from "@dicebear/collection";

function Avatar({ seed, className }: { seed: string; className?: string }) {
  const avatar = createAvatar(lorelei, {
    seed,
  });
  const svg = avatar.toString();
  // Convert SVG to a data URL
  const dataUrl = `data:image/svg+xml;base64,${Buffer.from(svg).toString(
    "base64"
  )}`;
  return (
    <Image
      src={dataUrl}
      alt="user avatar"
      width={100}
      height={100}
      className={className}
    />
  );
}

export default Avatar;
