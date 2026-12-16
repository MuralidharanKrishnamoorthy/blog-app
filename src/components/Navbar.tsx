"use client";

import Link from "next/link";
import { Suspense, useRef } from "react";
import { usePathname } from "next/navigation";
import { EditOutlined, HomeOutlined, MenuOutlined, UserOutlined } from "@ant-design/icons";
import { BookmarkIcon } from "./BookmarkButton";
import { LogoutButton } from "./LogoutButton";
import { useAuth } from "../context/AuthContext";

export const Navbar = () => (
  <Suspense fallback={<NavbarContent />}>
    <NavbarWithPathname />
  </Suspense>
);

const NavbarWithPathname = () => {
  const pathname = usePathname();
  return <NavbarContent pathname={pathname} />;
};

const NavbarContent = ({ pathname }: { pathname?: string }) => {
  const editing = pathname?.endsWith("/edit");
  const { user, isLoading } = useAuth();
  const actions = useRef<HTMLDivElement>(null);

  const closeActions = () => actions.current?.hidePopover();

  return (
    <header>
      <nav aria-label="Main navigation">
        <Link href="/" replace={editing} className="brand" aria-label="BlogNest home">
          <span className="brand-logo" aria-hidden="true" />
          Blog<span>Nest</span>
        </Link>

        <div className="desktop-auth">
          {!isLoading && !user ? (
            <>
              <Link href="/login" className="btn-outline">Log in</Link>
              <Link href="/register" className="btn-primary">Sign up</Link>
            </>
          ) : null}
        </div>
        <div className="mobile-actions">
          <LogoutButton className="btn-outline" />
          {!user && !isLoading && (
            <>
              <button className="btn-outline" popoverTarget="nav-actions">
                <MenuOutlined aria-hidden="true" /> Actions
              </button>
              <div id="nav-actions" ref={actions} popover="auto">
                <Link href="/login" onClick={closeActions}>Log in</Link>
                <Link href="/register" onClick={closeActions}>Sign up</Link>
              </div>
            </>
          )}
        </div>
      </nav>
      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        {[
          { href: "/", label: "Home", Icon: HomeOutlined },
          { href: "/bookmarks", label: "Saved", Icon: BookmarkIcon },
          { href: "/blogs/create", label: "Write", Icon: EditOutlined },
          { href: "/profile", label: "Profile", Icon: UserOutlined },
        ].map(({ href, label, Icon }) => (
          <Link key={href} href={href} replace={editing} aria-current={pathname === href ? "page" : undefined}>
            <Icon aria-hidden="true" /> {label}
          </Link>
        ))}
      </nav>
    </header>
  );
};
