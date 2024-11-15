import Image from "next/image";

interface LogoIconProps {
  size?: number;
  className?: string;
}

export function LogoIcon({ size = 32, className }: LogoIconProps) {
  return (
    <Image
      src="/ReactStudyKitLogo.svg"
      alt="ReactStudyKit Logo"
      width={size}
      height={size}
      className={className}
    />
  );
}
