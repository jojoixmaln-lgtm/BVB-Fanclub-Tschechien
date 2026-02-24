export const metadata = {
    title: 'Zápasy',
    description: 'Rozpis nadcházejících zápasů BVB.'
};

export default function MatchesPage() {
    return (
        <section className="flex flex-col gap-8">
            <h1 className="text-5xl font-black uppercase text-primary mb-8">Rozpis Zápasů</h1>
            
            <div className="overflow-x-auto rounded-lg border border-neutral-800">
                <table className="w-full text-left">
                    <thead className="bg-neutral-900 uppercase text-xs font-bold text-neutral-400 border-b border-neutral-800">
                        <tr>
                            <th className="px-6 py-4">Datum</th>
                            <th className="px-6 py-4">Soupeř</th>
                            <th className="px-6 py-4">Místo</th>
                            <th className="px-6 py-4 text-right">Čas</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-800 text-neutral-200">
                        <tr className="bg-neutral-900/50 hover:bg-neutral-900 transition-colors group cursor-pointer">
                            <td className="px-6 py-4 font-mono text-primary group-hover:text-white transition-colors">So, 2.3.</td>
                            <td className="px-6 py-4 font-bold text-lg">FC Bayern München</td>
                            <td className="px-6 py-4 text-neutral-400">Signal Iduna Park (Domácí)</td>
                            <td className="px-6 py-4 text-right font-mono text-primary">18:30</td>
                        </tr>
                        <tr className="hover:bg-neutral-900 transition-colors group cursor-pointer">
                            <td className="px-6 py-4 font-mono text-neutral-400 group-hover:text-white transition-colors">Ne, 10.3.</td>
                            <td className="px-6 py-4 font-bold">RB Leipzig</td>
                            <td className="px-6 py-4 text-neutral-400">Red Bull Arena (Venku)</td>
                            <td className="px-6 py-4 text-right font-mono">15:30</td>
                        </tr>
                        <tr className="bg-neutral-900/50 hover:bg-neutral-900 transition-colors group cursor-pointer">
                            <td className="px-6 py-4 font-mono text-neutral-400 group-hover:text-white transition-colors">St, 13.3.</td>
                            <td className="px-6 py-4 font-bold">Eintracht Frankfurt</td>
                            <td className="px-6 py-4 text-neutral-400">Signal Iduna Park (Domácí)</td>
                            <td className="px-6 py-4 text-right font-mono">20:30</td>
                        </tr>
                         <tr className="hover:bg-neutral-900 transition-colors group cursor-pointer">
                            <td className="px-6 py-4 font-mono text-neutral-400 group-hover:text-white transition-colors">So, 16.3.</td>
                            <td className="px-6 py-4 font-bold">VfB Stuttgart</td>
                            <td className="px-6 py-4 text-neutral-400">Mercedes-Benz Arena (Venku)</td>
                            <td className="px-6 py-4 text-right font-mono">15:30</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div className="mt-8 p-6 bg-neutral-900 border border-neutral-800 rounded-lg text-center">
                <p className="text-neutral-400 mb-4">Chceš dostávat upozornění na zápasy?</p>
                <button className="btn bg-primary text-black font-bold hover:bg-white transition-colors">
                    Odebírat kalendář
                </button>
            </div>
        </section>
    );
}
