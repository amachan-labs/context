export default function Footer() {
  return (
    <footer className="border-t border-ink/10 mt-24">
      <div className="container-wide py-10 flex flex-col md:flex-row gap-4 md:items-center md:justify-between text-sm text-ink/60">
        <p>© {new Date().getFullYear()} Portfolio. All rights reserved.</p>
        <p className="font-serif">Built with Next.js</p>
      </div>
    </footer>
  );
}
