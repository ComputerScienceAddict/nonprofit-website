import Image from "next/image";
import { images } from "@/config/images";
import ProgramsContent from "@/components/Programs";

export const metadata = {
  title: "Programs | Community Impact",
  description: "Where we work: schools, safe houses, refugee support, and more across Uganda, India, Nepal, Somalia, Mexico, and the USA.",
};

export default function ProgramsPage() {
  return (
    <>
      <div className="relative w-full aspect-[21/9] sm:aspect-[3/1] bg-[var(--primary)]">
        <Image
          src={images.programs}
          alt=""
          fill
          className="object-cover opacity-90"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[var(--primary)]/60" />
      </div>
      <ProgramsContent />
    </>
  );
}
