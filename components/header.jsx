const navItems = [
    { linkText: 'O nás', href: '#o-nas' },
    { linkText: 'Setkání', href: '#setkani' },
    { linkText: 'Členství', href: '#clenstvi' },
    { linkText: 'Atmosféra', href: '#atmosfera' },
    { linkText: 'Kontakt', href: '#kontakt' }
];

export function Header() {
    return (
        <nav className="flex flex-wrap items-center gap-6 pt-6 pb-10 sm:pt-10 md:pb-16">
            <a href="#top" className="group inline-flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-primary text-primary-content font-black text-lg shadow-soft">
                    BVB
                </span>
                <span className="flex flex-col leading-tight">
                    <span className="text-xs uppercase tracking-[0.25em] text-muted">Fanclub</span>
                    <span className="text-lg font-semibold">BVB Česko</span>
                </span>
            </a>
            {!!navItems?.length && (
                <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                    {navItems.map((item, index) => (
                        <li key={index}>
                            <a href={item.href} className="inline-flex px-2 py-1.5 rounded-full border border-transparent hover:border-primary/40">
                                {item.linkText}
                            </a>
                        </li>
                    ))}
                </ul>
            )}
            <a
                href="#clenstvi"
                className="ml-auto btn btn-sm"
            >
                Přidej se
            </a>
        </nav>
    );
}
