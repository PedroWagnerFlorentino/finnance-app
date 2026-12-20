function HeroBackdrop() {
    return (
        <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 mask-[linear-gradient(to_bottom,black_70%,transparent)]"
        >
            <div className="absolute -top-85 right-25 size-140 rounded-[65%_0%_0%_60%] bg-accent/10" />
            <div className="absolute -top-30 -right-40 size-90 rounded-full bg-surface" />

            <div className="pointer-events-none absolute top-33 -right-45 size-300 rounded-[65%_35%_40%_40%] bg-accent/15"/>

            <div className="absolute -top-16 -left-24 h-96 w-136 bg-[radial-gradient(closest-side,var(--color-surface),transparent)]" />
        </div>
    );
}

export default HeroBackdrop;