"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Check, ChevronDown, Search, X } from "lucide-react";
import { Flag } from "@/components/flag";
import { useLocalePath } from "@/components/locale-link";
import {
  DEFAULT_LOCALE,
  LOCALES,
  LOCALE_REGIONS,
  getFlagCode,
  getNativeLanguageName,
  type Locale,
} from "@/lib/i18n";
import { cn } from "@/lib/utils";

type LanguageSwitcherProps = {
  id?: string;
  compact?: boolean;
  className?: string;
};

const ALL_REGIONS = "Semua";
const MOBILE_QUERY = "(max-width: 639px)";

function subscribeToMobile(callback: () => void) {
  const media = window.matchMedia(MOBILE_QUERY);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function useIsMobile() {
  return useSyncExternalStore(
    subscribeToMobile,
    () => window.matchMedia(MOBILE_QUERY).matches,
    () => false,
  );
}

export function LanguageSwitcher({
  id,
  compact = false,
  className,
}: LanguageSwitcherProps) {
  const generatedId = useId();
  const panelId = `${id ?? generatedId}-panel`;
  const titleId = `${id ?? generatedId}-title`;
  const { prefix, rest } = useLocalePath();
  const current = prefix ?? DEFAULT_LOCALE;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeRegion, setActiveRegion] = useState(ALL_REGIONS);
  const [openCount, setOpenCount] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    if (!open || !isMobile) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open, isMobile]);

  useEffect(() => {
    if (!open) return;
    searchRef.current?.focus({ preventScroll: true });

    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node;
      if (
        !rootRef.current?.contains(target) &&
        !panelRef.current?.contains(target)
      )
        setOpen(false);
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const regions = useMemo(() => {
    const term = query.trim().toLowerCase();
    return LOCALE_REGIONS.filter(
      (region) =>
        term || activeRegion === ALL_REGIONS || region.name === activeRegion,
    )
      .map((region) => ({
        name: region.name,
        locales: region.locales.filter((code) => {
          if (!term) return true;
          const haystack =
            `${LOCALES[code].label} ${getNativeLanguageName(code)} ${code}`.toLowerCase();
          return haystack.includes(term);
        }),
      }))
      .filter((region) => region.locales.length > 0);
  }, [query, activeRegion]);

  function hrefFor(code: Locale) {
    return code === DEFAULT_LOCALE
      ? rest
      : `/${code}${rest === "/" ? "" : rest}`;
  }

  function toggle() {
    setOpen((value) => {
      if (!value) setOpenCount((count) => count + 1);
      return !value;
    });
    setQuery("");
    setActiveRegion(ALL_REGIONS);
  }

  function close() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  let itemIndex = 0;

  const panel = (
    <div
      ref={panelRef}
      id={panelId}
      role="dialog"
      aria-modal={isMobile && open ? "true" : "false"}
      aria-labelledby={titleId}
      inert={!open}
      translate="no"
      className={cn(
        "notranslate flex flex-col overflow-hidden bg-popover/98 text-popover-foreground backdrop-blur-3xl backdrop-saturate-150 transition-[opacity,transform,visibility] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
        isMobile
          ? cn(
              "fixed inset-0 z-[60] h-dvh w-full pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]",
              open
                ? "visible translate-y-0 opacity-100"
                : "invisible translate-y-4 opacity-0",
            )
          : cn(
              "absolute right-0 z-50 max-h-[min(38rem,calc(100dvh-6rem))] w-[min(40rem,calc(100vw-2rem))] rounded-3xl border border-foreground/10 shadow-2xl shadow-background ring-1 ring-background/60",
              compact
                ? "top-full mt-3 origin-top-right"
                : "bottom-full mb-3 origin-bottom-right",
              open
                ? "visible translate-y-0 scale-100 opacity-100"
                : cn(
                    "invisible scale-[0.97] opacity-0",
                    compact ? "-translate-y-2" : "translate-y-2",
                  ),
            ),
      )}
    >
      <div className="flex flex-col gap-5 px-5 pt-5 pb-4 sm:px-6 sm:pt-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-center gap-4">
            <div className="relative shrink-0">
              <Flag
                code={getFlagCode(current)}
                className="size-12 rounded-full ring-2 ring-foreground/15"
              />
              <span className="absolute -right-0.5 -bottom-0.5 flex size-5 items-center justify-center rounded-full bg-link ring-2 ring-popover">
                <Check
                  className="size-3 text-background"
                  strokeWidth={3}
                  aria-hidden="true"
                />
              </span>
            </div>
            <div className="flex min-w-0 flex-col gap-0.5">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-link">
                Saat ini
              </p>
              <h2
                id={titleId}
                className="text-lg font-semibold tracking-tight text-balance text-foreground"
              >
                {LOCALES[current].label}
                <span className="font-normal text-muted-foreground">{` · ${getNativeLanguageName(current)}`}</span>
              </h2>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Pilih wilayah — konten diterjemahkan otomatis ke bahasa
                lokalnya.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={close}
            className="flex size-8 shrink-0 items-center justify-center rounded-full bg-foreground/8 text-muted-foreground transition-all hover:rotate-90 hover:bg-foreground/15 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link"
          >
            <X className="size-4" aria-hidden="true" />
            <span className="sr-only">Tutup</span>
          </button>
        </div>

        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <label htmlFor={`${panelId}-search`} className="sr-only">
            Cari wilayah atau bahasa
          </label>
          <input
            ref={searchRef}
            id={`${panelId}-search`}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={`Cari di ${Object.keys(LOCALES).length} wilayah dan bahasa`}
            autoComplete="off"
            className="h-10 w-full rounded-xl border border-foreground/10 bg-foreground/5 pr-3 pl-10 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-link/60 focus:bg-foreground/8 focus:outline-none"
          />
        </div>

        {!query && (
          <div
            role="tablist"
            aria-label="Filter wilayah"
            className="-mx-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] sm:-mx-6 sm:px-6 [&::-webkit-scrollbar]:hidden"
          >
            {[ALL_REGIONS, ...LOCALE_REGIONS.map((region) => region.name)].map(
              (name) => {
                const selected = name === activeRegion;
                const count =
                  name === ALL_REGIONS
                    ? Object.keys(LOCALES).length
                    : (LOCALE_REGIONS.find((region) => region.name === name)
                        ?.locales.length ?? 0);
                return (
                  <button
                    key={name}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveRegion(name)}
                    className={cn(
                      "flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link",
                      selected
                        ? "bg-foreground text-background"
                        : "bg-foreground/6 text-foreground/75 hover:bg-foreground/12 hover:text-foreground",
                    )}
                  >
                    {name}
                    <span
                      className={cn(
                        "tabular-nums",
                        selected
                          ? "text-background/60"
                          : "text-muted-foreground",
                      )}
                    >
                      {count}
                    </span>
                  </button>
                );
              },
            )}
          </div>
        )}
      </div>

      <div className="h-px bg-foreground/10" aria-hidden="true" />

      <div
        key={`${openCount}-${activeRegion}`}
        data-lenis-prevent
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pt-5 pb-6 sm:px-6"
      >
        {regions.length === 0 ? (
          <p className="py-10 text-center text-sm text-muted-foreground">
            {`Tidak ada wilayah yang cocok dengan "${query}".`}
          </p>
        ) : (
          <div className="flex flex-col gap-6">
            {regions.map((region) => (
              <section
                key={region.name}
                aria-label={region.name}
                className="flex flex-col gap-2"
              >
                <div className="flex items-center gap-3">
                  <h3 className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                    {region.name}
                  </h3>
                  <div
                    className="h-px flex-1 bg-foreground/8"
                    aria-hidden="true"
                  />
                </div>
                <ul className="grid grid-cols-1 gap-x-2 gap-y-1 sm:grid-cols-2">
                  {region.locales.map((code) => {
                    const active = code === current;
                    const delay = Math.min(itemIndex++, 16) * 22;
                    return (
                      <li
                        key={code}
                        className={cn(
                          open &&
                            "animate-in fade-in-0 slide-in-from-bottom-1 fill-mode-both duration-500",
                        )}
                        style={{ animationDelay: `${delay}ms` }}
                      >
                        {/* A full page load lets Google Translate start fresh (or be removed) for the new language. */}
                        <a
                          href={hrefFor(code)}
                          hrefLang={LOCALES[code].language}
                          aria-current={active ? "true" : undefined}
                          onClick={() => setOpen(false)}
                          className={cn(
                            "group/item -mx-2 flex items-center gap-3 rounded-xl px-2 py-2 transition-colors duration-200 hover:bg-foreground/6 focus-visible:bg-foreground/6 focus-visible:outline-none",
                            active && "bg-link/10 hover:bg-link/15",
                          )}
                        >
                          <Flag
                            code={getFlagCode(code)}
                            label={LOCALES[code].label}
                            className={cn(
                              "size-8 rounded-full ring-1 ring-foreground/15 transition-transform duration-300 ease-out group-hover/item:scale-110",
                              active && "ring-2 ring-link",
                            )}
                          />
                          <span className="flex min-w-0 flex-1 flex-col">
                            <span
                              className={cn(
                                "truncate text-sm text-foreground/90 group-hover/item:text-foreground",
                                active && "font-medium text-foreground",
                              )}
                            >
                              {LOCALES[code].label}
                            </span>
                            <span className="truncate text-xs text-muted-foreground">
                              {getNativeLanguageName(code)}
                            </span>
                          </span>
                          {active ? (
                            <Check
                              className="size-4 shrink-0 text-link"
                              aria-hidden="true"
                            />
                          ) : (
                            <ArrowUpRight
                              className="size-3.5 shrink-0 -translate-x-1 text-muted-foreground opacity-0 transition-all duration-300 group-hover/item:translate-x-0 group-hover/item:opacity-100"
                              aria-hidden="true"
                            />
                          )}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div
      ref={rootRef}
      className={cn("notranslate relative", className)}
      translate="no"
    >
      <button
        ref={triggerRef}
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls={panelId}
        aria-haspopup="dialog"
        className={cn(
          "group flex items-center gap-2 rounded-full text-xs text-foreground/80 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link",
          compact ? "px-2 py-1 hover:bg-foreground/6" : "py-0.5",
          open && "text-foreground",
          open && compact && "bg-foreground/8",
        )}
      >
        <Flag
          code={getFlagCode(current)}
          className="size-4 rounded-full ring-foreground/20 transition-transform duration-300 group-hover:scale-110"
        />
        <span className={cn(compact && "font-medium tracking-wide")}>
          {compact ? current.toUpperCase() : LOCALES[current].label}
        </span>
        <span className="sr-only">{" — ubah wilayah dan bahasa"}</span>
        <ChevronDown
          className={cn(
            "size-3 text-silver transition-transform duration-300",
            open && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>

      {/* On mobile the panel is portaled to <body> so it can cover the whole screen, including the
          fixed header (whose backdrop-filter would otherwise trap a fixed child inside it). */}
      {isMobile ? createPortal(panel, document.body) : panel}
    </div>
  );
}
