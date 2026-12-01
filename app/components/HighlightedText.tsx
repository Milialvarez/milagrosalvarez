/** Renderiza un párrafo resaltando los fragmentos marcados como **texto**, sin usar HTML crudo. */
export function HighlightedText({ text }: { text: string }) {
  return (
    <p>
      {text.split("**").map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className="text-violet-400 font-bold">{part}</span>
        ) : (
          part
        ),
      )}
    </p>
  );
}
