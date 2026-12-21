import Image from "next/image";

export function Logo() {
  return (
    <Image
      src="/logos/aspen-lockup-white.svg"
      alt="Aspen"
      width={473}
      height={136}
      loading="eager"
      unoptimized
    />
  );
}
