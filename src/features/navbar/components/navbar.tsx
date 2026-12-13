"use client";

import * as React from "react";
import { Menu } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useScrolled } from "@/shared/hooks/use-scroll";
import { useActiveSection } from "@/shared/hooks/use-section-observer";
import { navSections, profile } from "@/shared/constants/profile";
import { Container } from "@/shared/ui";
import { useT } from "@/shared/i18n";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";
import { LanguageToggle } from "./language-toggle";

function scrollToSection(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/**
 * Barre de navigation sobre en 3 zones équilibrées :
 * identité à gauche, 5 liens centrés, langue & thème à droite.
 */
export function Navbar() {
  const scrolled = useScrolled(8);
  const active = useActiveSection();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const t = useT();
  const reducedMotion = useReducedMotion();

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b bg-background transition-colors",
        scrolled ? "border-border" : "border-transparent"
      )}
    >
      <Container className="grid h-14 grid-cols-[1fr_auto] items-center gap-4 lg:grid-cols-[1fr_auto_1fr]">
        <a
          href="#hero"
          onClick={(e) => scrollToSection(e, "hero")}
          className="justify-self-start font-display text-lg font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          {profile.name}
        </a>

        <nav aria-label="Navigation principale" className="hidden items-center gap-8 lg:flex">
          {navSections.map((item) => {
            const isActive = active === item.id;

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollToSection(e, item.id)}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "relative py-1 label-caps transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
                  isActive ? "opacity-100" : "opacity-65 hover:opacity-100"
                )}
              >
                {t(item.labelKey)}
                {isActive &&
                  (reducedMotion ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-primary"
                    />
                  ) : (
                    <motion.span
                      layoutId="nav-active-bar"
                      aria-hidden="true"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-primary"
                    />
                  ))}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-0.5 justify-self-end">
          <LanguageToggle />
          <ThemeToggle />

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="cursor-pointer rounded-none lg:hidden"
                aria-label={t("common.openMenu")}
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="top" className="px-6 pt-16 pb-10 sm:px-10">
              <SheetTitle className="sr-only">{t("common.openMenu")}</SheetTitle>
              <nav className="flex flex-col">
                {navSections.map((item) => {
                  const isActive = active === item.id;

                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        setMobileOpen(false);
                        scrollToSection(e, item.id);
                      }}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "border-b border-border py-4 font-display text-3xl font-medium tracking-tight transition-colors last:border-b-0",
                        isActive ? "font-semibold text-primary" : "hover:text-primary"
                      )}
                    >
                      {t(item.labelKey)}
                    </a>
                  );
                })}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
    </header>
  );
}
