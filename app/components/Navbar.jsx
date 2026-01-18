"use client";

import { assets } from "../assets/assets";
import { Home as HomeIcon, User, Folder, Mail, Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const year = new Date().getFullYear();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", icon: HomeIcon, href: "/" },
    { name: "About", icon: User, href: "/about" },
    { name: "Projects", icon: Folder, href: "/projects" },
    { name: "Contact", icon: Mail, href: "/contact" },
  ];

  return (
    <>
      <div className="md:hidden fixed top-0 left-0 right-0 bg-neutral-900 z-50 flex items-center justify-between px-4 py-2 border-b border-neutral-800">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-md hover:bg-neutral-800 transition"
        >
          <Menu className="w-6 h-6 text-neutral-200" />
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden fixed top-14 left-0 right-0 bg-neutral-900 z-40 flex flex-col px-4 py-2 border-b border-neutral-800">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-md hover:bg-neutral-800 transition ${
                  isActive ? "bg-neutral-800 font-semibold" : ""
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </Link>
            );
          })}
        </div>
      )}

      <aside className="hidden md:flex h-screen w-64 bg-neutral-900 text-neutral-200 flex-col px-4 py-6 border-r border-neutral-800">
        <div className="flex flex-col items-center gap-3 mb-10 relative">
          <div className="relative w-16 h-16 rounded-full overflow-hidden">
            <Image
              src={assets.profile_picture}
              alt="Profile picture"
              fill
              sizes="64px"
              className="object-cover"
            />
          </div>
          <div className="text-center">
            <div className="font-semibold">Eerik Ojala</div>
            <div className="text-sm text-neutral-400">Student</div>
          </div>
        </div>

        <nav className="flex flex-col gap-2 text-sm">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-3 rounded-md hover:bg-neutral-800 w-full transition ${
                  isActive ? "bg-neutral-800 font-semibold" : ""
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto text-xs text-neutral-500 text-center pt-4">
          © {year} Eerik Ojala
        </div>
      </aside>
    </>
  );
};

export default Navbar;
