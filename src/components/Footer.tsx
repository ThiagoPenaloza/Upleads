export default function Footer() {
  return (
    <footer className="w-full text-center text-xs text-zinc-500 py-6 border-t border-zinc-800 bg-transparent">
      © {new Date().getFullYear()} Upleads. <a href="mailto:contact@upleads.com" className="underline hover:text-accent ml-1">Contact</a>
    </footer>
  );
}
