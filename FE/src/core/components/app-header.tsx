"use client";

import { Code } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { useAppNameSpase } from "@/hooks/useNamespace";
import { cn } from "@/utils/classname";
// import ThemeToggle from "./theme-toggle";

export default function AppHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const namespace = useAppNameSpase();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50  backdrop-blur-sm p-6 border-b transition-all duration-200",
        isScrolled ? "border-b-border shadow-md" : "border-b-transparent"
      )}
    >
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-4">
          {/* Company Logo */}
          <Link href="/" className="flex gap-1 items-center">
            <Image
              src="/images/creaton.png"
              alt="Logo"
              width={50}
              height={50}
            />
            <h1 className="text-lg font-extrabold">Creaton</h1>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          {/* <ThemeToggle /> */}
          {/* <LanguageDropdown />
          <NotificationDropdown /> */}
          {/* <UserDropdown /> */}
          <Button variant={"glassmor"} className=" flex gap-1">
            <Code />
            Developer
          </Button>
        </div>
      </div>
    </nav>
  );
}
