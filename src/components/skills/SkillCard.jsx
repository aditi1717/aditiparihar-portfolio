export default function SkillCard({ skill }) {
  const { name, icon: Icon, color } = skill;

  return (
    <div
      className="group flex min-w-0 items-center gap-2.5 rounded-xl border border-gray-700/80 bg-[#131025]/90 px-2.5 py-2 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#8245ec]/70 hover:bg-[#1a1433] hover:shadow-[0_0_16px_rgba(130,69,236,0.25)] xs:px-3 xs:py-2.5 sm:gap-3"
    >
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#1d1736] transition-transform duration-300 group-hover:scale-110 group-hover:border-[#8245ec]/60 xs:h-9 xs:w-9">
        {Icon && (
          <Icon
            className="h-4 w-4 xs:h-5 xs:w-5"
            style={{ color }}
            aria-hidden="true"
          />
        )}
      </div>
      <span className="min-w-0 break-words text-left text-xs font-medium leading-snug text-gray-200 transition-colors duration-300 group-hover:text-white sm:text-sm">
        {name}
      </span>
    </div>
  );
}
