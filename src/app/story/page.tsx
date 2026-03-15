import Image from "next/image";
import { images } from "@/config/images";
import StoryContent from "@/components/Story";

export const metadata = {
  title: "Our Story | Community Impact",
  description: "We become in our lives what we do with our love. The story behind our work.",
};

export default function StoryPage() {
  return (
    <>
      <div className="relative w-full aspect-[4/5] sm:aspect-[3/2] max-h-[70vh] bg-[var(--cream)]">
        <Image
          src={images.story}
          alt=""
          fill
          className="object-cover object-top"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[var(--cream)]/30" />
      </div>
      <StoryContent />
    </>
  );
}
