import Image from "next/image";
import { images } from "@/config/images";
import ContactContent from "@/components/Contact";

export const metadata = {
  title: "Contact | Community Impact",
  description: "Get in touch. Questions about our work, partnerships, or how to get involved?",
};

export default function ContactPage() {
  return (
    <>
      <div className="relative w-full aspect-[21/9] sm:aspect-[3/1] bg-[var(--foreground)]">
        <Image
          src={images.contact}
          alt=""
          fill
          className="object-cover opacity-70"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[var(--foreground)]/50" />
      </div>
      <ContactContent />
    </>
  );
}
