import Image from "next/image";
import { images } from "@/config/images";
import MissionContent from "@/components/Mission";

export const metadata = {
  title: "Our Mission | Community Impact",
  description: "Who we are: fighting for human rights, caring for the vulnerable, and providing education in conflict zones since 2002.",
};

export default function MissionPage() {
  return (
    <>
      <div className="relative w-full aspect-[21/9] sm:aspect-[3/1] bg-[var(--cream)]">
        <Image
          src={images.mission}
          alt=""
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[var(--foreground)]/20" />
      </div>
      <MissionContent />
    </>
  );
}
