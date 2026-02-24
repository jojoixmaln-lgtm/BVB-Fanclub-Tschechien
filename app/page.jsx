import Link from 'next/link';
import { Card } from 'components/card';

export default function Page() {
    return (
        <div className="flex flex-col gap-12 sm:gap-24">
            {/* Hero Section */}
            <section className="relative flex flex-col items-center justify-center py-20 text-center sm:py-32">
                <div className="absolute inset-0 overflow-hidden -z-10">
                    <div className="absolute top-0 left-1/2 w-[1000px] h-[1000px] -translate-x-1/2 -translate-y-1/2 bg-primary/20 rounded-full blur-3xl opacity-50"></div>
                </div>
                
                <h1 className="mb-6 text-6xl font-black tracking-tighter text-white uppercase sm:text-8xl drop-shadow-lg">
                    <span className="text-primary">Echte</span> Liebe
                </h1>
                <p className="max-w-2xl mb-10 text-xl font-medium text-neutral-300 sm:text-2xl">
                    Oficiální fanklub Borussia Dortmund v České republice.
                    <br />
                    Fandíme společně, žijeme fotbalem.
                </p>
                <div className="flex flex-col gap-4 sm:flex-row">
                    <Link href="/clenstvi" className="text-black bg-primary border-primary btn btn-lg hover:bg-white hover:text-black">
                        Staň se členem
                    </Link>
                    <Link href="/zapasy" className="text-white border border-white/20 bg-white/5 btn btn-lg hover:bg-white/10 backdrop-blur-sm">
                        Rozpis zápasů
                    </Link>
                </div>
            </section>

            {/* Next Match Section */}
            <section className="grid gap-8 md:grid-cols-2">
                <div className="flex flex-col justify-center">
                    <h2 className="mb-4 text-3xl font-bold uppercase tracking-wide border-l-4 border-primary pl-4">
                        Příští zápas
                    </h2>
                    <p className="text-neutral-400 mb-6">
                        Nenechte si ujít další bitvu našich borců. Sledujte zápas společně s námi v našich partnerských hospodách.
                    </p>
                    <Link href="/zapasy" className="text-primary hover:text-white font-bold inline-flex items-center gap-2">
                        Všechny zápasy &rarr;
                    </Link>
                </div>
                <Card className="!bg-neutral-900 !text-white border border-neutral-800 shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/20 transition-all duration-500"></div>
                    <div className="flex flex-col items-center text-center z-10 relative">
                        <div className="text-sm font-bold tracking-widest text-primary uppercase mb-2">Bundesliga • 24. Kolo</div>
                        <div className="text-4xl font-black mb-4 flex items-center gap-4">
                            <span>BVB</span>
                            <span className="text-2xl text-neutral-500">vs</span>
                            <span>BAYERN</span>
                        </div>
                        <div className="text-xl font-medium text-white mb-6">
                            Sobota, 2. Března • 18:30
                        </div>
                        <div className="w-full bg-neutral-800 rounded-lg p-3 text-center">
                            <span className="text-neutral-400 text-sm">Signal Iduna Park</span>
                        </div>
                    </div>
                </Card>
            </section>

            {/* Latest News Grid */}
            <section>
                <div className="flex items-end justify-between mb-8">
                    <h2 className="text-3xl font-bold uppercase tracking-wide border-l-4 border-primary pl-4">
                        Novinky z klubu
                    </h2>
                    <Link href="/novinky" className="hidden text-sm font-bold text-neutral-400 sm:block hover:text-primary">
                        Archiv článků
                    </Link>
                </div>
                
                <div className="grid gap-6 sm:grid-cols-3">
                    {[
                        {
                            title: "Výjezd do Dortmundu",
                            date: "20. Února 2026",
                            excerpt: "Organizujeme společný autobusový zájezd na domácí zápas proti Lipsku. Poslední volná místa!"
                        },
                        {
                            title: "Sraz fanoušků v Praze",
                            date: "15. Února 2026",
                            excerpt: "Pojďme společně sledovat derby v naší domovské hospodě. Pivo a currywurst zajištěny."
                        },
                        {
                            title: "Nová kolekce suvenýrů",
                            date: "10. Února 2026",
                            excerpt: "Nová trička a šály fanklubu jsou nyní k dispozici pro všechny členy se slevou 20%."
                        }
                    ].map((news, i) => (
                        <Link href={`/novinky/${i}`} key={i} className="group">
                            <article className="h-full p-6 transition-colors border rounded-lg bg-neutral-900 border-neutral-800 hover:border-primary/50 hover:bg-neutral-800">
                                <time className="block mb-2 text-xs font-bold tracking-wider text-primary uppercase">{news.date}</time>
                                <h3 className="mb-3 text-xl font-bold text-white group-hover:text-primary transition-colors">{news.title}</h3>
                                <p className="text-sm text-neutral-400">{news.excerpt}</p>
                            </article>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Join CTA */}
            <section className="relative px-6 py-16 overflow-hidden text-center bg-primary rounded-2xl sm:px-12 sm:py-24">
                 <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-10 mix-blend-overlay"></div>
                 <div className="relative z-10 flex flex-col items-center">
                    <h2 className="mb-4 text-4xl font-black text-black uppercase sm:text-5xl">
                        Staň se součástí rodiny
                    </h2>
                    <p className="max-w-2xl mb-8 text-lg font-medium text-black/80">
                        Získejte exkluzivní přístup k lístkům, slevy na merchandise a možnost účastnit se našich akcí.
                    </p>
                    <Link href="/clenstvi" className="bg-black text-white btn btn-lg border-black hover:bg-neutral-800 hover:border-neutral-800">
                        Registrovat se
                    </Link>
                 </div>
            </section>
        </div>
    );
}
