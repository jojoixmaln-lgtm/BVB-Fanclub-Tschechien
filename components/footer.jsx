import Link from 'next/link';

export function Footer() {
    return (
        <footer className="pt-16 pb-12 sm:pt-24 sm:pb-16 border-t border-neutral-900 mt-24">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-neutral-500">
                <p>
                    &copy; {new Date().getFullYear()} BVB Fanclub Česko. Všechna práva vyhrazena.
                </p>
                <div className="flex gap-6">
                    <Link href="/o-nas" className="hover:text-primary transition-colors">O nás</Link>
                    <Link href="/kontakt" className="hover:text-primary transition-colors">Kontakt</Link>
                    <Link href="/clenstvi" className="hover:text-primary transition-colors">Členství</Link>
                </div>
            </div>
            <p className="text-center text-xs text-neutral-600 mt-8">
                Toto je neoficiální fanouškovská stránka. Všechny ochranné známky jsou majetkem příslušných vlastníků.
            </p>
        </footer>
    );
}
