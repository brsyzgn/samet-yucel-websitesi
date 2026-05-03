type SectionTitleProps = {
  title: string;
  description?: string;
  centered?: boolean;
};

export function SectionTitle({ title, description, centered = false }: SectionTitleProps) {
  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-base text-[#DDE4F0] md:text-lg">{description}</p> : null}
    </div>
  );
}
