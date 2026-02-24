export default function Page() {
    return (
        <div id="top" className="flex flex-col gap-16 sm:gap-24">
            <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                <div className="space-y-6">
                    <span className="chip reveal">Borussia Dortmund • Česká komunita</span>
                    <h1 className="reveal reveal-delay-1">Fanclub BVB z Česka, který žije každým zápasem.</h1>
                    <p className="text-muted reveal reveal-delay-2">
                        Společně sledujeme Bundesligu i Evropu, organizujeme výjezdy a budujeme komunitu pro všechny
                        fanoušky BVB v Česku. Přidej se k lidem, kteří žijí pro Žlutou zeď.
                    </p>
                    <div className="flex flex-wrap gap-4 reveal reveal-delay-3">
                        <a href="#clenstvi" className="btn btn-lg">Staň se členem</a>
                        <a href="#setkani" className="btn btn-lg btn-outline">Nejbližší setkání</a>
                    </div>
                    <div className="flex flex-wrap gap-6 text-sm text-muted">
                        <div>
                            <p className="font-semibold text-white">15+ měst</p>
                            <p>Společné sledování po celé republice</p>
                        </div>
                        <div>
                            <p className="font-semibold text-white">150+ členů</p>
                            <p>Aktivní komunita fanoušků</p>
                        </div>
                        <div>
                            <p className="font-semibold text-white">8 výjezdů</p>
                            <p>Do Dortmundu i na výjezdy</p>
                        </div>
                    </div>
                </div>
                <div className="panel-strong p-8 sm:p-10 grid gap-6 relative overflow-hidden">
                    <div className="absolute inset-0 grid-lines opacity-40" aria-hidden="true" />
                    <div className="relative space-y-4">
                        <h2>Co fanclub nabízí</h2>
                        <ul className="space-y-3 text-muted">
                            <li>Organizované setkání v hospodách a sportbarech</li>
                            <li>Skupinové výjezdy na Signal Iduna Park</li>
                            <li>VIP newsletter s novinkami a tipy</li>
                            <li>Klubové šály a merch v limitovaných edicích</li>
                        </ul>
                        <a href="#kontakt" className="btn btn-sm">Napiš koordinátorovi</a>
                    </div>
                </div>
            </section>

            <section id="o-nas" className="panel grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
                <div className="space-y-4">
                    <h2>O nás</h2>
                    <p className="text-muted">
                        BVB Česko spojuje fanoušky, kteří chtějí sdílet atmosféru Dortmundu i doma. Vznikli jsme jako
                        komunita kolem společného sledování, dnes máme síť koordinátorů a pravidelné akce v celé
                        republice.
                    </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 p-5">
                        <h3>Komunita</h3>
                        <p className="text-muted">Skupiny v Praze, Brně, Ostravě i menších městech.</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 p-5">
                        <h3>Zážitek</h3>
                        <p className="text-muted">Společné choreo, tomboly a tematické večery.</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 p-5">
                        <h3>Informace</h3>
                        <p className="text-muted">Interní kanály se zprávami, vstupenkami a tipy na cestu.</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 p-5">
                        <h3>Respekt</h3>
                        <p className="text-muted">Férový support a atmosféra pro všechny generace.</p>
                    </div>
                </div>
            </section>

            <section id="setkani" className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="panel space-y-6">
                    <h2>Nejbližší setkání</h2>
                    <div className="grid gap-4">
                        <div className="rounded-2xl border border-white/10 p-5">
                            <p className="text-xs uppercase tracking-[0.24em] text-muted">Praha</p>
                            <h3 className="mt-2">Signal Iduna Pub, 29. 2. 2026</h3>
                            <p className="text-muted">Společné sledování ligového zápasu, otevřeno od 18:00.</p>
                        </div>
                        <div className="rounded-2xl border border-white/10 p-5">
                            <p className="text-xs uppercase tracking-[0.24em] text-muted">Brno</p>
                            <h3 className="mt-2">Žlutá zeď Bar, 3. 3. 2026</h3>
                            <p className="text-muted">Předzápasové posezení, kvíz o historii BVB.</p>
                        </div>
                        <div className="rounded-2xl border border-white/10 p-5">
                            <p className="text-xs uppercase tracking-[0.24em] text-muted">Ostrava</p>
                            <h3 className="mt-2">Westfalen Lounge, 7. 3. 2026</h3>
                            <p className="text-muted">Tombola o klubový merch, stream v HD.</p>
                        </div>
                    </div>
                </div>
                <div className="panel-strong p-8 sm:p-10 space-y-5">
                    <h2>Chceš výjezd?</h2>
                    <p className="text-muted">
                        Každý měsíc organizujeme společnou cestu na domácí zápas. Vyřizujeme dopravu, vstupenky i
                        koordinaci na místě. Vždy s ohledem na bezpečnost a fanouškovskou kulturu BVB.
                    </p>
                    <ul className="space-y-3 text-muted">
                        <li>Odjezd z Prahy, Brna a Ostravy</li>
                        <li>Možnost jednodenní i víkendové varianty</li>
                        <li>Balíček s fanclub šálou a doprovodem</li>
                    </ul>
                    <a href="#kontakt" className="btn btn-sm">Získat info k výjezdu</a>
                </div>
            </section>

            <section id="clenstvi" className="panel grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
                <div className="space-y-5">
                    <h2>Členství</h2>
                    <p className="text-muted">
                        Členství znamená přístup k uzavřeným informacím, přednostní vstupenky a komunitu, která drží
                        pospolu. Vyber si úroveň, která ti sedí.
                    </p>
                    <div className="flex flex-wrap gap-3">
                        <span className="chip">Roční členství</span>
                        <span className="chip">Sleva na merch</span>
                        <span className="chip">Priorita na výjezdy</span>
                    </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 p-6 space-y-3">
                        <h3>Základ</h3>
                        <p className="text-muted">Pro fanoušky, kteří chtějí být u dění.</p>
                        <p className="text-2xl font-semibold">490 Kč / rok</p>
                        <ul className="text-sm text-muted space-y-2">
                            <li>Newsletter a komunitní kanál</li>
                            <li>Setkání v regionech</li>
                            <li>Slevy u partnerů</li>
                        </ul>
                    </div>
                    <div className="rounded-2xl border border-primary/40 p-6 space-y-3 bg-primary/5">
                        <h3>Aktivní</h3>
                        <p className="text-muted">Pro ty, kdo chtějí jezdit pravidelně.</p>
                        <p className="text-2xl font-semibold">1 250 Kč / rok</p>
                        <ul className="text-sm text-muted space-y-2">
                            <li>Priorita na výjezdy</li>
                            <li>Limitovaný merch</li>
                            <li>Osobní koordinátor</li>
                        </ul>
                    </div>
                </div>
            </section>

            <section id="atmosfera" className="panel grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="space-y-4">
                    <h2>Atmosféra fanclubu</h2>
                    <p className="text-muted">
                        Nepotřebuješ být v Dortmundu, abys cítil Žlutou zeď. Společné sledování, zpěv a chorea dělají z
                        každého zápasu událost.
                    </p>
                    <div className="flex flex-wrap gap-4 text-sm text-muted">
                        <div>
                            <p className="text-3xl font-semibold text-white">24</p>
                            <p>komunitních akcí ročně</p>
                        </div>
                        <div>
                            <p className="text-3xl font-semibold text-white">5</p>
                            <p>organizovaných výjezdů v sezoně</p>
                        </div>
                        <div>
                            <p className="text-3xl font-semibold text-white">1</p>
                            <p>jediná Žlutá zeď v Česku</p>
                        </div>
                    </div>
                </div>
                <div className="rounded-3xl border border-white/10 bg-neutral-900/50 p-6 sm:p-8">
                    <h3>Co říkají členové</h3>
                    <div className="mt-4 space-y-4 text-muted">
                        <p>„Poprvé jsem jel do Dortmundu díky fanclubu a bylo to nezapomenutelné.“</p>
                        <p>„Skvělé akce v hospodě, vždycky potkám nové fanoušky.“</p>
                        <p>„Organizace výjezdů je profi, díky za jistotu a partu.“</p>
                    </div>
                </div>
            </section>

            <section id="kontakt" className="grid gap-8 lg:grid-cols-[1fr_1fr]">
                <div className="panel space-y-4">
                    <h2>Kontakt</h2>
                    <p className="text-muted">
                        Napiš koordinátorům fanclubu, ozvi se s dotazem nebo rezervuj místo na setkání.
                    </p>
                    <div className="space-y-3 text-muted">
                        <p><strong className="text-white">Email:</strong> info@bvbcesko.cz</p>
                        <p><strong className="text-white">Telefon:</strong> +420 777 123 456</p>
                        <p><strong className="text-white">Instagram:</strong> @bvbcesko</p>
                    </div>
                </div>
                <form className="panel space-y-4">
                    <h3>Rychlá zpráva</h3>
                    <input className="input w-full" placeholder="Jméno" type="text" />
                    <input className="input w-full" placeholder="Email" type="email" />
                    <textarea className="input w-full min-h-[140px]" placeholder="Napiš, co máš na srdci." />
                    <button className="btn btn-sm" type="button">Odeslat zprávu</button>
                </form>
            </section>
        </div>
    );
}
