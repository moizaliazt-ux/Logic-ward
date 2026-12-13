import Image from "next/image";
import { serviceImageMap, serviceSupportingImages } from "@/lib/data/service-images";

interface ServiceCategoryImageProps {
  categoryId: string;
  priority?: boolean;
  supporting?: boolean;
  className?: string;
  sizes?: string;
}

export function ServiceCategoryImage({
  categoryId,
  priority = false,
  supporting = false,
  className = "",
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 640px",
}: ServiceCategoryImageProps) {
  const image = (supporting ? serviceSupportingImages : serviceImageMap)[categoryId];
  if (!image) return null;

  return (
    <div className={`relative overflow-hidden bg-brand-card ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
        style={{ objectPosition: image.position }}
      />
    </div>
  );
}
