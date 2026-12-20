import getHourMessage from "../../lib/getHourMessage";
import HeroBackdrop from "./HeroBackdrop";
interface HomeHeroProps {
    name: string;
}

function HomeHero({ name }: HomeHeroProps) {

    return (
        // TEM QUE COLOCAR UMA IMAGEM PARA O FUNDO
        <section className="relative isolate overflow-hidden">
            <HeroBackdrop />
            <div className="flex items-center justify-between gap-6 px-4 pt-10 pb-14 md:px-8 md:pt-14 md:pb-28">

                <div>
                    <h1 className="font-display font-semibold text-xl md:text-4xl">{getHourMessage(new Date().getHours())} {name}</h1>
                    <p className="font-display text-muted text-sm md:text-xl">Veja como estão suas finanças esse mês!</p>

                </div>
                <span>FUTURO MASCOTE</span>
            </div>
        </section>
    )

};

export default HomeHero;