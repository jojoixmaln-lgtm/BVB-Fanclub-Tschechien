export const metadata = {
    title: 'Novinky',
    description: 'Aktuality z BVB Fanclub Česko.'
};

export default function NewsPage() {
    return (
        <section className="flex flex-col gap-8">
            <h1 className="text-5xl font-black uppercase text-primary mb-8">Novinky</h1>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                    { title: "Sraz fanoušků v Praze", date: "15. Února 2026", excerpt: "Pojďme společně sledovat derby v naší domovské hospodě.", link: "#" },
                    { title: "Nová kolekce suvenýrů", date: "10. Února 2026", excerpt: "Nová trička a šály fanklubu jsou nyní k dispozici.", link: "#" },
                    { title: "Valná hromada 2025", date: "1. Ledna 2026", excerpt: "Zápis z výroční schůze fanklubu.", link: "#" },
                    { title: "Výjezd do Lipska", date: "12. Prosince 2025", excerpt: "Reportáž z našeho posledního výjezdu.", link: "#" },
                    { title: "Vánoční večírek", date: "5. Prosince 2025", excerpt: "Fotogalerie z vánoční oslavy fanklubu.", link: "#" },
                    { title: "Nový web spuštěn!", date: "24. Listopadu 2025", excerpt: "Vítejte na našem novém webu.", link: "#" }
                ].map((news, i) => (
                    <a href={news.link} key={i} className="group block bg-neutral-900 border border-neutral-800 rounded-lg p-6 hover:border-primary transition-colors">
                        <time className="block text-primary text-xs font-bold uppercase mb-2">{news.date}</time>
                        <h2 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">{news.title}</h2>
                        <p className="text-neutral-400 text-sm">{news.excerpt}</p>
                    </a>
                ))}
            </div>
        </section>
    );
}
