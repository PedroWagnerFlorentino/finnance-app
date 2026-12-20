import HomeHero from "./HomeHero";
import CardQuickActions from "../../components/CardQuickActions";
import CardBalance from "../../components/CardBalance";
import { Plus } from "lucide-react"


function HomePage() {
    return (
        <div className="w-full">
            <HomeHero name="Futuro Usuário" />
            <div className="flex flex-col gap-4 px-5 pb-8 md:grid md:grid-cols-2 md:-mt-12 md:p-6">
                <div className="hidden md:block">
                    <CardQuickActions />
                </div>
                <div className="md:hidden">
                    <button
                        type="button"
                        className="flex h-14 w-full items-center justify-center gap-2 rounded-card bg-accent/60 
                                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-95"
                    >
                        <Plus className="size-5" />
                        Adicionar transação
                    </button>
                </div>
                <div>
                    <CardBalance balanceCents={12000} />
                </div>

            </div>
        </div>
    )
};

export default HomePage;