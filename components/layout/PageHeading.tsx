type PageHeadingProps = {
  title: string;
  subtitle?: string;
  /** id of the heading element, for aria-labelledby on the section. */
  id?: string;
};

/** The thin bar that opens each section: page title on the left, subtitle on the right. */
export default function PageHeading({ title, subtitle, id }: PageHeadingProps) {
  return (
    <div className="w-full border-t border-b border-light-outline bg-light-surface">
      <div className="w-full px-6 md:px-10 py-3.5 flex items-baseline justify-between gap-4">
        <h2 id={id} className="font-headline text-headline-md text-light-on-surface">
          {title}
        </h2>
        {subtitle && (
          <span className="font-body text-body-sm text-light-on-surface-variant text-right">
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}
