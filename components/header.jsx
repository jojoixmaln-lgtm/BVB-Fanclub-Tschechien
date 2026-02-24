import Link from 'next/link';

const navItems = [
    { linkText: 'Domů', href: '/' },
    { linkText: 'O nás', href: '/o-nas' },
    { linkText: 'Zápasy', href: '/zapasy' },
    { linkText: 'Členství', href: '/clenstvi' },
    { linkText: 'Kontakt', href: '/kontakt' }
];

export function Header() {
    return (
        <nav className="flex flex-wrap items-center gap-4 pt-6 pb-12 sm:pt-12 md:pb-24">
            <Link href="/" className="font-bold text-3xl tracking-tighter text-primary">
                BVB CZECH
            </Link>
            {!!navItems?.length && (
                <ul className="flex flex-wrap gap-x-4 gap-y-1 ml-auto">
                    {navItems.map((item, index) => (
                        <li key={index}>
                            <Link
                                href={item.href}
                                className="inline-flex px-1.5 py-1 font-medium transition hover:text-primary sm:px-3 sm:py-2"
                            >
                                {item.linkText}
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </nav>
    );
}
