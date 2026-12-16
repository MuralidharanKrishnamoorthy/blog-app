"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export const Navbar = () => {
  const { user, isLoading, logout } = useAuth();
  const [error, setError] = useState("");

  const handleLogout = async () => {
    setError("");
    try {
      await logout();
    } catch {
      setError("We couldn't confirm logout. Check your connection and try again.");
    }
  };


  return (
    <header className="border-b border-stone-200 bg-white">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex min-h-17 max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-8"
      >
        <Link href="/" className="brand">
          <span className="brand-logo" aria-hidden="true" />
          Blog<span>Nest</span>
        </Link>

        <div className="flex items-center gap-4 text-sm font-medium sm:gap-6">
          {isLoading ? (
            <span role="status" className="text-stone-500">Loading…</span>
          ) : user ? (
            <>
              <Link href="/profile" className="profile-link" aria-label={`Profile of ${user.name}`}>
                <span className="nav-avatar" aria-hidden="true">{user.name.charAt(0).toUpperCase()}</span>
                <span className="nav-name">{user.name}</span>
              </Link>
              <button type="button" onClick={handleLogout} className="btn-outline">
                Log out
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="btn-outline">Log in</Link>
              <Link href="/register" className="btn-primary">Sign up</Link>
            </>
          )}
        </div>
      </nav>
      {error && (
        <p role="alert" className="px-4 pb-3 text-center text-sm text-red-700">
          {error}{" "}
          <button type="button" onClick={handleLogout} className="cursor-pointer underline">
            Retry logout
          </button>
        </p>
      )}
    </header>
  );
};
