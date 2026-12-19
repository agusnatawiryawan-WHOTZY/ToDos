import CardsStastistik from "./cardsStastistik";

export default function Header() {
    return (
        <header className="flex flex-col gap-4">
            <section id="headJudul" className="flex flex-col gap-3 min-sm:items-start items-center">
                <h1 className="text-4xl font-bold text-primary ">
                    My Tasks
                </h1>
                <p className="text-base">Organize your day, one task at a time.</p>
            </section>
            <CardsStastistik/>
        </header>
    )
}