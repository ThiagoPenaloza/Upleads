"use client";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import FeaturesSection from "@/components/FeaturesSection";
import Footer from "@/components/Footer";
import Logo from "@/components/Logo";

const HERO_TITLE = "Upleads";
const HERO_SUBTITLE = "Fast, simple, and reliable CRM built for paid-traffic marketers.";
const CTA_TEXT = "Join our early access list.";
const CTA_BUTTON = "Early Access";
const CTA_PLACEHOLDER = "Your email";
const CTA_SUCCESS = "Thank you! You’re on the list.";
const CTA_ERROR = "Please enter a valid email address.";
const FEATURES = [
  {
    title: "Never lose a lead",
    desc: "All your leads, always tracked and never lost."
  },
  {
    title: "Track UTM & ad performance",
    desc: "See which campaigns drive results with full UTM analytics."
  },
  {
    title: "Simple, fast, and reliable",
    desc: "No clutter. Just the tools you need, lightning fast."
  }
];

export default function Home() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      await new Promise((res) => setTimeout(res, 800));
      if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error("Invalid email");
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="relative min-h-screen flex flex-col bg-transparent">
      {/* Animated background glow */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center">
        <div className="w-[60vw] h-[60vw] max-w-3xl max-h-3xl bg-cyan-600/10 blur-3xl rounded-full animate-pulse-slow" />
      </div>
      {/* Sticky Navbar */}
      <nav className="sticky top-0 z-20 w-full bg-transparent backdrop-blur-md py-4 flex items-center justify-between px-6 border-b border-zinc-800/40">
        <Logo />
        <a href="#early-access" className="text-accent hover:underline font-medium transition-colors duration-300">Early Access</a>
      </nav>
      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 pt-16 pb-8 z-10">
        <section className="w-full max-w-2xl mx-auto text-center flex flex-col items-center gap-6">
          <h1 className="mb-2 flex items-center justify-center w-full">
            <span className="text-5xl sm:text-7xl font-extrabold tracking-tight">
              {/* @ts-expect-error: Logo accepts className and iconSize props */}
              <Logo className="text-5xl sm:text-7xl" iconSize={36} />
            </span>
          </h1>
          <p className="text-lg sm:text-2xl text-zinc-300 font-medium mb-2">
            {HERO_SUBTITLE}
          </p>
          <p className="text-base text-zinc-400 mb-4">{CTA_TEXT}</p>
          <form
            id="early-access"
            onSubmit={handleSubmit}
            className="w-full flex flex-col sm:flex-row items-center gap-3 justify-center"
          >
            <Input
              type="email"
              required
              placeholder={CTA_PLACEHOLDER}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-zinc-900/80 border-zinc-700 text-zinc-100 placeholder:text-zinc-500 shadow-md focus:ring-accent focus:border-accent"
              disabled={status === "loading"}
              aria-label="Email address"
            />
            <Button
              type="submit"
              className="px-6 py-2 bg-accent hover:bg-accent/80 text-white font-semibold shadow-lg transition duration-300 ease-in-out"
              disabled={status === "loading"}
            >
              {status === "loading" ? "Sending..." : CTA_BUTTON}
            </Button>
          </form>
          {status === "success" && (
            <p className="text-cyan-400 text-sm mt-2">{CTA_SUCCESS}</p>
          )}
          {status === "error" && (
            <p className="text-red-400 text-sm mt-2">{CTA_ERROR}</p>
          )}
        </section>
        {/* Features Section */}
        <FeaturesSection features={FEATURES} />
        {/* Second CTA Section */}
        <section className="w-full max-w-xl mx-auto mt-16 mb-8 bg-zinc-900/80 rounded-2xl shadow-xl p-8 flex flex-col items-center gap-4 border border-zinc-800">
          <h2 className="text-2xl font-bold text-white mb-2">Ready to grow your leads?</h2>
          <p className="text-zinc-300 mb-2">Get early access and be the first to try Upleads.</p>
          <form
            onSubmit={handleSubmit}
            className="w-full flex flex-col sm:flex-row items-center gap-3 justify-center"
          >
            <Input
              type="email"
              required
              placeholder={CTA_PLACEHOLDER}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-zinc-900/80 border-zinc-700 text-zinc-100 placeholder:text-zinc-500 shadow-md focus:ring-accent focus:border-accent"
              disabled={status === "loading"}
              aria-label="Email address"
            />
            <Button
              type="submit"
              className="px-6 py-2 bg-accent hover:bg-accent/80 text-white font-semibold shadow-lg transition duration-300 ease-in-out"
              disabled={status === "loading"}
            >
              {status === "loading" ? "Sending..." : CTA_BUTTON}
            </Button>
          </form>
          {status === "success" && (
            <p className="text-cyan-400 text-sm mt-2">{CTA_SUCCESS}</p>
          )}
          {status === "error" && (
            <p className="text-red-400 text-sm mt-2">{CTA_ERROR}</p>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
