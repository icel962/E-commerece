"use client";

import React, { JSX, useContext, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import CategoriesNavLink from "./CategoriesNavLink";
import { signOut, useSession } from "next-auth/react";
import { useRouter, usePathname } from "next/navigation";
import { Moon, ShoppingCart, Sun } from "lucide-react";
import { CartContext } from "@/context/cart.context";
import { useTheme } from "next-themes";
import logo from "../../../../public/images/freshcart-logo.svg";

export default function Navbar(): JSX.Element {
    const { theme, setTheme } = useTheme();
    const router = useRouter();
    const { data } = useSession();
    const context = useContext(CartContext);
    const pathname = usePathname();
    const [menuOpen, setMenuOpen] = useState<boolean>(false);

    async function handleLogout(): Promise<void> {
        await signOut();
        router.push("/login");
    }

    const linkStyle = (active: boolean) =>
        `relative px-4 py-2 rounded-full font-medium transition-all duration-300 ${active
            ? "bg-primary text-white shadow-md"
            : "text-gray-700 dark:text-gray-200 hover:bg-primary/10 dark:hover:bg-primary/20"
        }`;

    return (
        <>
            {/* ================= MOBILE NAV ================= */}
            <nav className="lg:hidden sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800 shadow-sm">
                <div className="container flex items-center justify-between py-3">
                    <Link href="/">
                        <Image src={logo} alt="Logo" className="w-28" priority />
                    </Link>

                    {data && (
                        <span className="text-sm font-semibold">
                            Hi, {data.user?.name}
                        </span>
                    )}

                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="w-10 h-10 flex items-center justify-center rounded-full bg-primary text-white"
                    >
                        ☰
                    </button>
                </div>
            </nav>

            {/* Mobile Overlay */}
            <div
                onClick={() => setMenuOpen(false)}
                className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${menuOpen ? "opacity-100 visible" : "opacity-0 invisible"
                    }`}
            />

            {/* Mobile Drawer */}
            <div
                className={`fixed top-0 left-0 h-full w-[280px] bg-white dark:bg-gray-900 shadow-2xl p-6 z-50 transform transition-transform duration-300 ${menuOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                <ul className="flex flex-col gap-4 mt-6">
                    <li>
                        <Link
                            href="/"
                            onClick={() => setMenuOpen(false)}
                            className={linkStyle(pathname === "/")}
                        >
                            Home
                        </Link>
                    </li>

                    <li>
                        <Link
                            href="/products"
                            onClick={() => setMenuOpen(false)}
                            className={linkStyle(pathname.startsWith("/products"))}
                        >
                            Products
                        </Link>
                    </li>

                    <li>
                        <CategoriesNavLink
                            className={linkStyle(pathname.startsWith("/categories"))}
                        />
                    </li>

                    <li>
                        <Link
                            href="/brands"
                            onClick={() => setMenuOpen(false)}
                            className={linkStyle(pathname.startsWith("/brands"))}
                        >
                            Brands
                        </Link>
                    </li>

                    {data && (
                        <li>
                            <Link
                                href="/allorders"
                                onClick={() => setMenuOpen(false)}
                                className={linkStyle(pathname.startsWith("/allorders"))}
                            >
                                Orders
                            </Link>
                        </li>
                    )}
                </ul>

                {/* Social Icons */}
                <ul className="flex gap-4 mt-10 text-xl text-gray-600 dark:text-gray-300">
                    <li><i className="fa-brands fa-facebook"></i></li>
                    <li><i className="fa-brands fa-instagram"></i></li>
                    <li><i className="fa-brands fa-twitter"></i></li>
                    <li><i className="fa-brands fa-linkedin"></i></li>
                    <li><i className="fa-brands fa-tiktok"></i></li>
                </ul>

                {/* Auth Buttons */}
                <div className="mt-10">
                    {data ? (
                        <button
                            onClick={() => {
                                handleLogout();
                                setMenuOpen(false);
                            }}
                            className="w-full py-2 bg-primary text-white rounded-full"
                        >
                            Logout
                        </button>
                    ) : (
                        <>
                            <Link
                                href="/login"
                                className="block mb-3 py-2 text-center rounded-full bg-gray-200 dark:bg-gray-800"
                            >
                                Login
                            </Link>
                            <Link
                                href="/register"
                                className="block py-2 text-center rounded-full bg-primary text-white"
                            >
                                Register
                            </Link>
                        </>
                    )}
                </div>
            </div>

            {/* ================= DESKTOP NAV ================= */}
            <nav className="hidden lg:block sticky top-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-gray-900/80 border-b border-gray-200 dark:border-gray-800">
                <div className="container flex justify-between items-center py-3">

                    {/* Left */}
                    <ul className="flex items-center gap-6">
                        <li>
                            <Link href="/">
                                <Image src={logo} alt="Logo" className="w-32" priority />
                            </Link>
                        </li>

                        <li>
                            <Link href="/" className={linkStyle(pathname === "/")}>
                                Home
                            </Link>
                        </li>

                        <li>
                            <Link
                                href="/products"
                                className={linkStyle(pathname.startsWith("/products"))}
                            >
                                Products
                            </Link>
                        </li>

                        <li>
                            <CategoriesNavLink
                                className={linkStyle(pathname.startsWith("/categories"))}
                            />
                        </li>

                        <li>
                            <Link
                                href="/brands"
                                className={linkStyle(pathname.startsWith("/brands"))}
                            >
                                Brands
                            </Link>
                        </li>

                        {data && (
                            <li>
                                <Link
                                    href="/allorders"
                                    className={linkStyle(pathname.startsWith("/allorders"))}
                                >
                                    Orders
                                </Link>
                            </li>
                        )}
                    </ul>

                    {/* Right */}
                    <ul className="flex items-center gap-6">
                        {/* Social */}
                        <ul className="flex gap-4 text-lg text-gray-600 dark:text-gray-300">
                            <li><i className="fa-brands fa-facebook"></i></li>
                            <li><i className="fa-brands fa-instagram"></i></li>
                            <li><i className="fa-brands fa-twitter"></i></li>
                            <li><i className="fa-brands fa-linkedin"></i></li>
                            <li><i className="fa-brands fa-tiktok"></i></li>
                        </ul>

                        {/* Cart */}
                        {data && (
                            <li className="relative">
                                <Link href="/cart">
                                    <ShoppingCart />
                                    {(context?.numOfCartItems ?? 0) > 0 && (
                                        <span className="absolute -top-2 -right-3 bg-primary text-white w-5 h-5 text-xs rounded-full flex items-center justify-center">
                                            {context?.numOfCartItems}
                                        </span>
                                    )}
                                </Link>
                            </li>
                        )}

                        {/* Auth */}
                        {data ? (
                            <>
                                <li
                                    onClick={handleLogout}
                                    className="cursor-pointer font-medium hover:text-primary"
                                >
                                    Logout
                                </li>
                                <li className="italic text-sm">
                                    Hi, <span className="font-semibold">{data.user?.name}</span>
                                </li>
                            </>
                        ) : (
                            <>
                                <li>
                                    <Link href="/login" className="hover:text-primary">
                                        Login
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/register"
                                        className="px-4 py-1.5 rounded-full bg-primary text-white"
                                    >
                                        Register
                                    </Link>
                                </li>
                            </>
                        )}

                        {/* Theme Toggle */}
                        <li>
                            {theme === "dark" ? (
                                <Sun
                                    className="cursor-pointer"
                                    onClick={() => setTheme("light")}
                                />
                            ) : (
                                <Moon
                                    className="cursor-pointer"
                                    onClick={() => setTheme("dark")}
                                />
                            )}
                        </li>
                    </ul>
                </div>
            </nav>

            {/* Floating Cart Mobile */}
            {data && (
                <div className="fixed bottom-6 right-6 lg:hidden z-50">
                    <Link
                        href="/cart"
                        className="relative bg-primary text-white p-4 rounded-full shadow-xl hover:scale-110 transition"
                    >
                        <ShoppingCart className="w-6 h-6" />
                        {(context?.numOfCartItems ?? 0) > 0 && (
                            <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                                {context?.numOfCartItems}
                            </span>
                        )}
                    </Link>
                </div>
            )}
        </>
    );
}