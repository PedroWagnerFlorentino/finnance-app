import { Bell, User } from "lucide-react"

function AppHeader() {
    return (
        <header className="flex w-full justify-between items-center py-4 md:py-6 px-4 md:px-10 bg-blue-50">
            <span className="text-xl md:text-2xl font-bold">Finnance</span>

            <div className="flex items-center gap-8">
                <button
                    aria-label="Notificações" type="button"
                    className="grid size-10 place-items-center rounded-full transition-colors hover:bg-ink-muted
                                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-95 cursor-pointer">
                    <Bell className="size-6" aria-hidden></Bell>
                </button>
                <button
                    aria-label="Abrir menu do perfil"
                    className="grid size-10 place-items-center rounded-full bg-accent/40 transition-colors hover:bg-ink-muted
                                    focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-95 cursor-pointer">
                    <User className="size-6" aria-hidden></User>
                </button>
            </div>
        </header>
    )
};

export default AppHeader;