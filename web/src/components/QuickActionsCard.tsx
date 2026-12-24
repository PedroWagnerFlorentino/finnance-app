import { Plus, CreditCardPlus, List, ChartNoAxesCombined } from "lucide-react";

const ACTIONSBUTTONS = [
  { label: "Registrar transação", icon: Plus },
  { label: "Adicionar entrada", icon: CreditCardPlus },
  { label: "Ver extrato", icon: List },
  { label: "Ver dashboard", icon: ChartNoAxesCombined },
];

function QuickActionsCard() {
  return (
    <section className="flex relative flex-col h-full rounded-card bg-surface border border-border shadow-card p-5 gap-4 text-spotlight-foreground">
      <div>
        <h2 className="text-lg font-semibold">Ações rápidas</h2>
        <p className="text-sm text-muted">O que gostaria de fazer?</p>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {ACTIONSBUTTONS.map((item) => (
          <div key={item.label} className="flex flex-col items-center gap-1">
            <button
              type="button"
              className="grid px-6 py-4 place-items-center rounded-control bg-accent/40 transition-colors hover:bg-accent/70 
                                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-95 cursor-pointer"
            >
              <item.icon className="size-6" aria-hidden />
            </button>
            <span className="text-sm text-center">{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default QuickActionsCard;
