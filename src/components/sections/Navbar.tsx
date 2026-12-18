"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Menu, X, ShoppingBag, ArrowRight, Sparkles } from "lucide-react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { useFounder } from "@/context/FounderContext";

const navLinks = [
    { name: "Protocol", href: "/protocol/" },
    { name: "Science", href: "/#science" },
    { name: "App", href: "/app/" },
    { name: "About", href: "/about" },
    { name: "Learn", href: "/learn", hiddenOnMobile: true },
    { name: "Research", href: "/research" },
];

export function Navbar({
    showCart = true,
    forceSolidDark = false,
    editorialTheme,
    subBar,
}: {
    showCart?: boolean;
    forceSolidDark?: boolean;
    editorialTheme?: "light" | "dark";
    subBar?: React.ReactNode;
} = {}) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();
    const { scrollY } = useScroll();
    const { cart, openCart } = useCart();
    const { isFounder, founderCode, bannerHeadline, bannerSubtext } = useFounder();

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 15);
    });

    const isEditorialLight = editorialTheme === "light";
    const isEditorialDark = editorialTheme === "dark";
    const isEditorial = Boolean(editorialTheme);

    const totalQuantity = cart?.totalQuantity || 0;
    const isActivatePage = pathname?.startsWith("/activate");
    const isProductPage = pathname === "/" || pathname?.startsWith("/products/") || isActivatePage;

    const handleActionClick = (e: React.MouseEvent) => {
        if (isProductPage) {
            const purchaseEl = document.getElementById("purchase-section") || document.getElementById("purchase");
            if (purchaseEl) {
                e.preventDefault();
                purchaseEl.scrollIntoView({ behavior: "smooth", block: "start" });
                setIsMobileMenuOpen(false);
            }
        }
    };

    const navSurfaceClass = isEditorialLight
        ? "bg-[#F8F9F7]/92 backdrop-blur-xl border-b border-[#E2E6E2] py-1"
        : isEditorialDark
        ? "bg-[#070A0F]/92 backdrop-blur-xl border-b border-white/[0.08] py-1"
        : forceSolidDark
        ? "bg-[#07090E]/95 backdrop-blur-xl border-b border-white/10 pt-1.5 shadow-lg shadow-black/25"
        : isScrolled
        ? "bg-[#07090E]/60 backdrop-blur-xl border-b border-white/10 py-1 shadow-lg shadow-black/20"
        : "bg-transparent py-2 md:py-3";

    const desktopLinkClass = isEditorialLight
        ? "text-xs md:text-sm font-medium text-[#64706B] hover:text-[#141918] transition-colors"
        : isEditorialDark
        ? "text-xs md:text-sm font-medium text-[#7D8A9C] hover:text-[#F3F5F7] transition-colors"
        : "text-xs md:text-sm font-medium text-white/70 hover:text-white transition-colors";

    const ctaLinkClass = isActivatePage
        ? "flex items-center gap-1.5 px-3.5 py-1.5 md:px-5 md:py-2 rounded-full bg-[linear-gradient(to_right,rgba(221,77,14,1)_0%,rgba(246,149,32,1)_32%,rgba(99,149,208,1)_68%,rgba(51,130,199,1)_100%)] text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.35)] font-bold text-xs md:text-sm hover:brightness-110 transition-all shadow-[0_0_18px_rgba(246,149,32,0.4)] cursor-pointer tracking-tight whitespace-nowrap"
        : isEditorialLight
        ? "flex items-center gap-1.5 px-3.5 py-1.5 md:px-4 md:py-1.5 rounded-full bg-[#141918] text-[#F8F9F7] font-semibold text-xs md:text-sm hover:bg-[#232C2A] transition-colors cursor-pointer tracking-tight whitespace-nowrap"
        : isEditorialDark
        ? "flex items-center gap-1.5 px-3.5 py-1.5 md:px-4 md:py-1.5 rounded-full bg-[#10B981] text-[#070A0F] font-semibold text-xs md:text-sm hover:bg-[#34D399] transition-colors cursor-pointer tracking-tight whitespace-nowrap"
        : "flex items-center gap-1.5 px-3.5 py-1.5 md:px-5 md:py-2 rounded-full bg-[var(--color-levl-cyan)] text-black font-bold text-xs md:text-sm hover:bg-[var(--color-levl-cyan)]/90 transition-all shadow-[0_0_15px_rgba(14,165,233,0.3)] cursor-pointer tracking-tight whitespace-nowrap";

    const cartBtnClass = isEditorialLight
        ? "flex items-center gap-1.5 px-3 py-1.5 md:px-4 md:py-1.5 rounded-full bg-[#FFFFFF] border border-[#CBD3CD] hover:border-[#059669] text-[#141918] transition-all cursor-pointer"
        : isEditorialDark
        ? "flex items-center gap-1.5 px-3 py-1.5 md:px-4 md:py-1.5 rounded-full bg-[#0E131B] border border-white/[0.16] hover:border-[#10B981] text-[#F3F5F7] transition-all cursor-pointer"
        : "flex items-center gap-1.5 px-3 py-1.5 md:px-4 md:py-1.5 rounded-full bg-white/10 border border-white/20 hover:border-[var(--color-levl-cyan)] text-white hover:text-[var(--color-levl-cyan)] transition-all cursor-pointer shadow-lg";

    return (
        <>
            <nav
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navSurfaceClass}`}
            >
                {/* Top Founder Announcement Strip (Shown ONLY when founder access is active) */}
                {isFounder && (
                    <div 
                        className="w-full bg-gradient-to-r from-emerald-950 via-teal-900 to-emerald-950 border-b border-[var(--color-levl-cyan)]/30 text-white text-xs py-2 px-3 sm:px-4 shadow-lg mb-1 -mt-2 md:-mt-3"
                    >
                        <Container className="flex flex-col items-center justify-center text-center">
                            <p className="text-xs sm:text-sm font-bold text-white tracking-tight leading-snug">
                                <span className="inline-flex items-center gap-1 bg-[var(--color-levl-cyan)] text-black text-[10px] font-black uppercase px-2 py-0.5 rounded shadow-sm mr-2 align-middle shrink-0">
                                    <Sparkles className="w-3 h-3 text-black" />
                                    {founderCode}
                                </span>
                                <span>{bannerHeadline}</span>
                            </p>
                            <p className="text-[11px] sm:text-xs text-[var(--color-levl-cyan)] font-medium leading-tight mt-1">
                                {bannerSubtext}
                            </p>
                        </Container>
                    </div>
                )}
                <Container className="flex items-center justify-between h-12 md:h-14">
                {/* Logo */}
                <Link href="/" className="flex items-center">
                    <Image
                        src="/images/levl-logo.png"
                        alt="LEVL"
                        width={110}
                        height={36}
                        className="h-6 md:h-7 w-auto object-contain"
                        priority
                    />
                </Link>

                {/* Desktop Navigation Links */}
                <div className="hidden md:flex items-center gap-7">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={desktopLinkClass}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Right Action: Morphing Cart / CTA & Mobile Menu */}
                <div className="flex items-center gap-2.5 md:gap-4">
                    <AnimatePresence mode="wait">
                        {totalQuantity > 0 ? (
                            /* When Cart has items -> Show Cart Button with Badge */
                            <motion.button
                                key="cart-button"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.2 }}
                                id="cart-trigger"
                                onClick={openCart}
                                className={cartBtnClass}
                                aria-label="Open Cart"
                            >
                                <ShoppingBag className={`w-4 h-4 ${isEditorialLight ? "text-[#059669]" : isEditorialDark ? "text-[#10B981]" : "text-[var(--color-levl-cyan)]"}`} />
                                <span className={`text-xs font-bold ${isEditorialLight ? "text-[#141918]" : isEditorialDark ? "text-[#F3F5F7]" : "text-white"}`}>Cart</span>
                                <span className={`${isEditorialLight ? "bg-[#059669] text-white" : isEditorialDark ? "bg-[#10B981] text-[#070A0F]" : "bg-[var(--color-levl-cyan)] text-black shadow-[0_0_8px_var(--color-levl-cyan)]"} font-extrabold text-[10px] w-4 h-4 rounded-full flex items-center justify-center ml-0.5`}>
                                    {totalQuantity}
                                </span>
                            </motion.button>
                        ) : (
                            /* When Cart is Empty -> Show High-Converting Action Button */
                            <motion.div
                                key="cta-button"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.2 }}
                            >
                                <Link
                                    href={isProductPage ? "#purchase-section" : "/products/longevity/#purchase-section"}
                                    onClick={handleActionClick}
                                    className={ctaLinkClass}
                                >
                                    <span>{isActivatePage ? "Join Waitlist" : "Get DeepCell"}</span>
                                    <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4" />
                                </Link>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Mobile Hamburger Menu Toggle */}
                    <button
                        className={`md:hidden p-1 rounded-lg transition-colors cursor-pointer ${
                            isEditorialLight
                                ? "text-[#141918] hover:bg-[#F0F2EE]"
                                : isEditorialDark
                                ? "text-[#F3F5F7] hover:bg-[#141B26]"
                                : "text-white hover:bg-white/10"
                        }`}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </Container>

            {/* Optional Attached Sub-Bar (e.g. /app sticky sub-navigation) */}
            {subBar}

            {/* Mobile Menu Dropdown */}
            {isMobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className={`absolute top-full left-0 right-0 backdrop-blur-xl border-b p-5 md:hidden flex flex-col gap-3 ${
                        isEditorialLight
                            ? "bg-[#FFFFFF]/98 border-[#E2E6E2] shadow-lg"
                            : isEditorialDark
                            ? "bg-[#0E131B]/98 border-white/[0.08] shadow-2xl"
                            : "bg-[#07090E]/95 border-white/10 shadow-2xl"
                    }`}
                >
                    {navLinks.map((link) => {
                        if (link.hiddenOnMobile) return null;
                        return (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`text-base font-medium py-2 border-b transition-colors ${
                                    isEditorialLight
                                        ? "text-[#141918] border-[#E2E6E2] hover:text-[#047857]"
                                        : isEditorialDark
                                        ? "text-[#F3F5F7] border-white/[0.08] hover:text-[#10B981]"
                                        : "text-white/90 border-white/5 hover:text-[var(--color-levl-cyan)]"
                                }`}
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        );
                    })}
                    <Link
                        href={isProductPage ? "#purchase-section" : "/products/longevity/#purchase-section"}
                        onClick={handleActionClick}
                        className={
                            isActivatePage
                                ? "w-full mt-2 py-3 rounded-full bg-[linear-gradient(to_right,rgba(221,77,14,1)_0%,rgba(246,149,32,1)_32%,rgba(99,149,208,1)_68%,rgba(51,130,199,1)_100%)] text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.35)] font-bold text-sm text-center shadow-lg block"
                                : isEditorialLight
                                ? "w-full mt-2 py-3 rounded-full bg-[#141918] text-[#F8F9F7] font-semibold text-sm text-center block"
                                : isEditorialDark
                                ? "w-full mt-2 py-3 rounded-full bg-[#10B981] text-[#070A0F] font-semibold text-sm text-center block"
                                : isEditorial
                                ? "w-full mt-2 py-3 rounded-full bg-[#141918] text-white font-semibold text-sm text-center block"
                                : "w-full mt-2 py-3 rounded-full bg-[var(--color-levl-cyan)] text-black font-bold text-sm text-center shadow-lg block"
                        }
                    >
                        {isActivatePage ? "Join Waitlist" : "Get DeepCell"}
                    </Link>
                </motion.div>
            )}
        </nav>

        {/* Spacer to push page content down when top founder banner is active */}
        {isFounder && (
            <div 
                aria-hidden="true" 
                className="w-full h-[68px] sm:h-[60px] md:h-[46px] pointer-events-none shrink-0" 
            />
        )}
        {/* Spacer for main navbar + attached subBar */}
        {subBar && (
            <div
                aria-hidden="true"
                className="w-full h-[108px] md:h-[116px] pointer-events-none shrink-0"
            />
        )}
    </>
    );
}
