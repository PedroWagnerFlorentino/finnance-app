import { useState } from "react";
import { Eye, EyeOff } from "lucide-react"

interface BalanceCardProps {
    balanceCents: number;
}

function BalanceCard({ balanceCents }: BalanceCardProps) {
    const [isVisible, setIsVisible] = useState(false);

    return (
        <section
            aria-labelledby="balance-title"
            className="relative isolate h-full overflow-hidden rounded-card bg-linear-to-br from-spotlight to-surface text-spotlight-foreground p-5 shadow-card border border-accent/25"
        >
            <div className="flex items-center justify-between gap-3">
                <h2 className="text-base md:text-lg font-semibold">
                    Saldo disponível
                </h2>

                <button
                    type="button"
                    onClick={() => setIsVisible((prev) => !prev)}
                    aria-label={isVisible ? "Ocultar saldo" : "Mostrar saldo"}
                    className="grid size-8 md:size-11 place-items-center rounded-full bg-accent/40 transition-colors hover:bg-accent/70 
                                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-95 cursor-pointer"
                >
                    {isVisible
                        ? <EyeOff className="size-5 md:size-7" /> // Se estiver para visualizar cai aqui para clicar e censurar
                        : <Eye className="size-5 md:size-7" /> // Se estiver censurado cai aqui para clicar e mostrar
                    }
                </button>
            </div>

            <p className="mt-6 text-3xl md:text-4xl font-bold tracking-tight tabular-nums">
                {isVisible ? `R$ ${balanceCents}` : "R$ ••••••"}
            </p>

            {/* decorative coins */}
            <div aria-hidden
                className="pointer-events-none absolute rounded-full -top-2 right-14 size-7 -z-10 border-2 border-coin motion-safe:animate-float
                md:-top-4 md:right-35 md:size-10"

            ></div>
            <div
                aria-hidden
                className="pointer-events-none absolute -right-6 -bottom-10 -z-10 size-25 motion-safe:animate-float
                md:-right-12 md:-bottom-14 md:size-40"
            >
                <div aria-hidden className="size-full rounded-full bg-coin/20" />
                <div aria-hidden className="absolute inset-5 md:inset-6 rounded-full border-2 border-coin/50" />
            </div>

        </section>
    );
}

export default BalanceCard;

