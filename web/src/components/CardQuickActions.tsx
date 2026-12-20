import { Plus, CreditCardPlus, List, ChartNoAxesCombined } from "lucide-react"

function CardQuickActions() {

    const ACTIONSBUTTONS = [
        { label: "Registrar transação", icon: <Plus /> },
        { label: "Adicionar entrada", icon: <CreditCardPlus /> },
        { label: "Ver extrato", icon: <List /> },
        { label: "Ver dashboard", icon: <ChartNoAxesCombined /> },
    ]

    return (
        <section className="flex flex-col h-full rounded-card bg-surface/60 border border-border shadow-card p-5 gap-4 text-spotlight-foreground">
            <div>
                <h3 className="text-lg font-semibold">Ações rápidas</h3>
                <p className="text-sm opacity-80">O que gostaria de fazer?</p>
            </div>
            <div className="grid grid-cols-4 gap-2">
                {ACTIONSBUTTONS.map((item) => (
                    <div
                        key={item.label}
                        className="flex flex-col items-center gap-1"
                    >
                        <button
                            type="button"
                            className="grid px-6 py-4 place-items-center rounded-3xl bg-accent/40 transition-colors hover:bg-accent/70 
                                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-95 cursor-pointer"
                        >
                            {item.icon}
                        </button>
                        <span className="text-sm text-center">{item.label}</span>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default CardQuickActions;