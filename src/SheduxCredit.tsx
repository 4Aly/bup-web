export default function SheduxCredit() {
  return (
    <p className="credit">
      <span className="credit__by">Built by</span>
      <a className="credit__link" href="https://discord.gg/NKb8SDRkTV" target="_blank" rel="noopener noreferrer" aria-label="sheduxdev works on Discord">
        <svg className="credit__mark" viewBox="150 78 262 352" aria-hidden="true">
          <path d="M316.6 150 A70 70 0 1 0 256 255 A70 70 0 1 1 195.4 360" fill="none" stroke="currentColor" strokeWidth="54" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="388" cy="372" r="14" fill="currentColor" />
        </svg>
        <span className="credit__name">sheduxdev <span>works</span></span>
      </a>
    </p>
  );
}
