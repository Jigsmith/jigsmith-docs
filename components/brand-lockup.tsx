/**
 * The Jigsmith lockup in the version that suits the current theme.
 * The brand guide asks for at least 120px of width, and clear space of 14/64
 * of the mark's height, which is just over 5px at this size.
 */
export function BrandLockup() {
  return (
    <span className="inline-flex p-1.5">
      <img
        src="/jigsmith-logo.svg"
        alt="Jigsmith Docs"
        width={136}
        height={25}
        className="h-auto w-[136px] max-w-none dark:hidden"
      />
      <img
        src="/jigsmith-logo-dark.svg"
        alt="Jigsmith Docs"
        width={136}
        height={25}
        className="hidden h-auto w-[136px] max-w-none dark:block"
      />
    </span>
  );
}
