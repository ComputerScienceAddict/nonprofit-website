import Image from "next/image";
import { images } from "@/config/images";
import DonateContent from "@/components/Donate";

export const metadata = {
  title: "Donate | Community Impact",
  description: "Thank you for your generosity. Your support brings hope and opportunity to vulnerable communities.",
};

export default function DonatePage() {
  return (
    <>
      <div className="relative w-full aspect-[21/9] sm:aspect-[3/1] bg-[var(--warm-white)]">
        <Image
          src={images.donate}
          alt=""
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[var(--primary)]/30" />
      </div>
      <DonateContent />
    </>
  );
}
