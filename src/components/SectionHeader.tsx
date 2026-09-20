interface SectionHeaderProps {
  eyebrow: string
  title: string
  description: string
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
      <div>
        <span className="text-secondary font-headline text-label-caps">
          {eyebrow}
        </span>
        <h2 className="font-headline text-headline-md text-on-background">
          {title}
        </h2>
      </div>
      <p className="font-body text-sm text-on-surface-variant max-w-md">
        {description}
      </p>
    </div>
  )
}