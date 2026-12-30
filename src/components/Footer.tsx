export default function Footer() {
  return (
    <footer className="border-t border-sage-light bg-sage-light/40">
      <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-foreground/60">
        <p>&copy; {new Date().getFullYear()} Helen Stone Counselling</p>
        <p>
          Website developed by{" "}
          <a
            href="https://www.jacobstone.co.uk"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-sage-dark"
          >
            Jacob Stone Design
          </a>
        </p>
      </div>
    </footer>
  );
}
