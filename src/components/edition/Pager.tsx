export function Pager({ step, subject }: { step: (d: number) => void; subject: string }) {
  return (
    <div className="pager">
      {[-1, 1].map((n) => (
        <button
          key={n}
          type="button"
          aria-label={(n === 1 ? "Next " : "Previous ") + subject}
          onClick={() => step(n)}
        >
          <svg
            viewBox="0 0 24 24"
            width="21"
            height="21"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d={n === 1 ? "M9 5l7 7-7 7" : "M15 5l-7 7 7 7"} />
          </svg>
        </button>
      ))}
    </div>
  );
}
