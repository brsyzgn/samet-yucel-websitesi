type TypewriterTitleProps = {
  text: string;
  className?: string;
};

export function TypewriterTitle({ text, className }: TypewriterTitleProps) {
  return <h2 className={["text-balance", className].filter(Boolean).join(" ")}>{text}</h2>;
}
