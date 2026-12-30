import Image from "next/image";

type SiteImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
  lazy?: boolean;
};

export function SiteImage({
  src,
  alt,
  width,
  height,
  className = "",
  priority = false,
  lazy = false,
}: SiteImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      priority={priority}
      loading={lazy ? "lazy" : undefined}
      unoptimized
    />
  );
}
