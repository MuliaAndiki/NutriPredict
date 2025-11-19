"use client";

import { Code } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { navigationMenuConfig } from "@/configs/app.config";
import { useAppNameSpase } from "@/hooks/useNamespace";
import { clearModels } from "@/stores/modelSlice/modelSlice";
import { cn } from "@/utils/classname";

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
          <Link href="/">
            <Image src="/images/logo.png" alt="Logo" width={40} height={40} />
          </Link>
        </div>
        <NavigationMenu>
          <NavigationMenuList>
            {navigationMenuConfig?.items?.map((item) => (
              <NavigationMenuItem key={item.title}>
                <NavigationMenuLink
                  href={item.href}
                  className={navigationMenuTriggerStyle()}
                >
                  {item.title}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-4">
          {/* <ThemeToggle /> */}
          {/* <LanguageDropdown />
          <NotificationDropdown /> */}
          {/* <UserDropdown /> */}
          <Button className=" flex gap-1">
            <Code />
            Developer
          </Button>
          <Button
            onClick={() => {
              namespace.dispatch(clearModels());
            }}
          >
            reset
          </Button>
        </div>
      </div>
    </nav>
  );
}
