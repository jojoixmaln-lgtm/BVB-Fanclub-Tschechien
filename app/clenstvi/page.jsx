export const metadata = {
    title: 'Členství',
    description: 'Staň se členem BVB Fanclub Česko.'
};

export default function MembershipPage() {
    return (
        <section className="flex flex-col gap-12 text-center items-center">
            <div className="max-w-2xl">
                <h1 className="text-5xl font-black uppercase text-primary mb-6">Členství</h1>
                <p className="text-xl text-neutral-300">
                    Podpoř svůj milovaný klub a staň se oficiálním členem fanklubu. Získej přístup k lístkům, exkluzivní slevy a mnoho dalšího.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl">
                {/* Standard Membership */}
                <div className="p-8 border border-neutral-700 rounded-2xl bg-neutral-900 hover:border-primary transition-colors group relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-all"></div>
                    <h2 className="text-2xl font-bold uppercase mb-2 group-hover:text-primary transition-colors">Standard</h2>
                    <div className="text-4xl font-black mb-6">500 Kč<span className="text-lg font-normal text-neutral-500">/rok</span></div>
                    <ul className="text-left space-y-3 mb-8 text-neutral-400">
                        <li className="flex items-center gap-2"><span className="text-primary">✓</span> Členská karta</li>
                        <li className="flex items-center gap-2"><span className="text-primary">✓</span> Přednostní právo na lístky</li>
                        <li className="flex items-center gap-2"><span className="text-primary">✓</span> Sleva 10% ve fanshopu</li>
                        <li className="flex items-center gap-2"><span className="text-primary">✓</span> Účast na valné hromadě</li>
                    </ul>
                    <button className="w-full btn border border-neutral-600 hover:border-primary hover:text-primary hover:bg-transparent">
                        Vybrat
                    </button>
                </div>

                {/* Premium Membership */}
                <div className="p-8 border-2 border-primary rounded-2xl bg-neutral-900 shadow-[0_0_30px_-10px_rgba(253,225,0,0.3)] relative overflow-hidden transform hover:-translate-y-1 transition-all duration-300">
                    <div className="absolute top-0 right-0 bg-primary text-black text-xs font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">Doporučeno</div>
                    <h2 className="text-2xl font-bold uppercase mb-2 text-primary">Premium</h2>
                    <div className="text-4xl font-black mb-6 text-white">1200 Kč<span className="text-lg font-normal text-neutral-500">/rok</span></div>
                    <ul className="text-left space-y-3 mb-8 text-white">
                        <li className="flex items-center gap-2"><span className="text-primary">✓</span> Všechny výhody Standard</li>
                        <li className="flex items-center gap-2"><span className="text-primary">✓</span> Exkluzivní BVB šála zdarma</li>
                        <li className="flex items-center gap-2"><span className="text-primary">✓</span> Sleva 20% ve fanshopu</li>
                        <li className="flex items-center gap-2"><span className="text-primary">✓</span> Pozvánka na VIP akce</li>
                         <li className="flex items-center gap-2"><span className="text-primary">✓</span> Hlasovací právo</li>
                    </ul>
                    <button className="w-full btn bg-primary text-black font-bold hover:bg-white transition-colors">
                        Stát se Premium
                    </button>
                </div>
            </div>
        </section>
    );
}
