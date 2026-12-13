
type Props = {
  title: string;
  description?: string;
};

export default function SectionHeading({
  title,
  description,
}: Props) {
  return (
    <div className="max-w-3xl text-left">
      <h2 className="text-[22px] font-semibold leading-snug tracking-wide text-white sm:text-[26px] md:text-[32px]">
        {title}
      </h2>

      {description && (
        <p className="mt-2 max-w-3xl text-[12px] font-light leading-relaxed tracking-wide text-slate-300 md:text-[13.5px]">
          {description}
        </p>
      )}
    </div>
  );
}
