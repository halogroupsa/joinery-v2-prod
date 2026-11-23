import { SmartImage } from "@/components/ui/smart-image";
import { PageHeroFrame, type PageHeroFrameProps } from "./page-hero-frame";

type PageHeroProps = Omit<PageHeroFrameProps, "background"> & {
  image?: { folder: string; base: string; alt: string };
};

export function PageHero({ image, ...props }: PageHeroProps) {
  return (
    <PageHeroFrame
      {...props}
      background={image && (
        <SmartImage
          folder={image.folder}
          base={image.base}
          alt={image.alt}
          priority
          sizes="100vw"
          className="!absolute inset-0 h-full w-full !rounded-none"
        />
      )}
    />
  );
}
