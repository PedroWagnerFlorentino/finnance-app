function HeroBackdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 mask-[linear-gradient(to_bottom,black_85%,transparent)] md:mask-[linear-gradient(to_bottom,black_70%,transparent)]"
    >
      <div className="absolute -top-40 -right-16 size-80 rounded-[65%_0%_0%_60%] bg-accent/10 md:-top-85 md:right-25 md:size-140" />

      <div className="absolute -top-16 -right-24 size-48 rounded-full bg-surface/60 md:-top-30 md:-right-40 md:size-90 md:bg-surface" />

      <div className="absolute top-28 -right-15 size-72 rounded-[65%_35%_40%_40%] bg-accent/15 md:top-33 md:-right-45 md:size-300" />

      <div className="absolute -top-10 -left-16 h-56 w-72 bg-[radial-gradient(closest-side,var(--color-surface),transparent)] md:-top-16 md:-left-24 md:h-96 md:w-136" />
    </div>
  );
}

export default HeroBackdrop;
