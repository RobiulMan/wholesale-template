"use client";
import Image from "next/image";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import darkLogo from "@/public/logo/excellusense black.png";
import lightLogo from "@/public/logo/excellusense white log.png";

const Logo = () => {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Create a simple blurred div as placeholder
  const BlurredPlaceholder = () => (
    <div className="w-[150px] h-[50px] relative">
      <div 
        className="absolute inset-0 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"
        style={{
          filter: "blur(10px)",
          transform: "scale(0.9)",
        }}
      />
    </div>
  );

  // Before hydration is complete
  if (!mounted) {
    return <BlurredPlaceholder />;
  }

  const logoSrc = resolvedTheme === "dark" ? lightLogo : darkLogo;
  
  return (
    <div className="w-[150px] h-[50px] relative">
      <Image
        src={logoSrc}
        alt="Logo"
        fill
        style={{ objectFit: "contain" }}
        priority
        sizes="150px"
        placeholder="blur"
        blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjUwIiB2aWV3Qm94PSIwIDAgMTUwIDUwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSIxNTAiIGhlaWdodD0iNTAiIGZpbGw9IiNFMkU4RjAiLz48L3N2Zz4="
      />
    </div>
  );
};

export default Logo;