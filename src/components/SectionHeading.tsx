type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function SectionHeading({ eyebrow, title, description }: Props) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? <div className="eyebrow">{eyebrow}</div> : null}
      <h2 className="section-title mt-3 font-black">{title}</h2>
      {description ? <p className="mt-4 text-white/72">{description}</p> : null}
    </div>
  );
}
