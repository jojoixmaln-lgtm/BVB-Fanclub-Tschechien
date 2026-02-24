export const metadata = {
    title: 'O nás',
    description: 'Historie a informace o BVB Fanclub Česko.'
};

export default function AboutPage() {
    return (
        <section className="flex flex-col items-center text-center gap-12">
            <h1 className="text-5xl font-black uppercase text-primary mb-6">O nás</h1>
            <div className="max-w-3xl space-y-6 text-lg text-neutral-300">
                <p>
                    Jsme oficiální fanklub Borussie Dortmund v České republice. Založen v roce 2012 skupinou nadšenců, kteří chtěli sdílet svou vášeň pro černo-žluté barvy.
                </p>
                <p>
                    Naším cílem je sdružovat fanoušky BVB z celého Česka, organizovat společné výjezdy na zápasy do Dortmundu i po Evropě a pořádat pravidelná setkání u piva při sledování přenosů.
                </p>
                <p>
                    Jsme hrdí na to, že jsme součástí celosvětové rodiny BVB. Echte Liebe není jen heslo, je to náš životní styl.
                </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 w-full max-w-4xl mt-12">
                <div className="bg-neutral-900 p-8 rounded-lg border border-neutral-800">
                    <div className="text-4xl font-bold text-primary mb-2">2012</div>
                    <div className="text-sm font-bold uppercase tracking-wider text-neutral-400">Rok založení</div>
                </div>
                <div className="bg-neutral-900 p-8 rounded-lg border border-neutral-800">
                    <div className="text-4xl font-bold text-primary mb-2">500+</div>
                    <div className="text-sm font-bold uppercase tracking-wider text-neutral-400">Aktivních členů</div>
                </div>
                <div className="bg-neutral-900 p-8 rounded-lg border border-neutral-800">
                    <div className="text-4xl font-bold text-primary mb-2">50+</div>
                    <div className="text-sm font-bold uppercase tracking-wider text-neutral-400">Výjezdů ročně</div>
                </div>
            </div>
        </section>
    );
}
