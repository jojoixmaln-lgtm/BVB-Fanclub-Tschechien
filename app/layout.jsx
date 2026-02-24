import '../styles/globals.css';
import { Footer } from '../components/footer';
import { Header } from '../components/header';

export const metadata = {
    title: {
        template: '%s | BVB Česko',
        default: 'BVB Česko – Fanclub'
    },
    description:
        'Neoficiální fanclub Borussia Dortmund v Česku. Společné sledování zápasů, výjezdy, komunita a novinky ze Žluté zdi.'
};

export default function RootLayout({ children }) {
    return (
        <html lang="cs">
            <head>
                <link rel="icon" href="/favicon.svg" sizes="any" />
            </head>
            <body className="antialiased text-white bg-ink">
                <div className="flex flex-col min-h-screen px-6 bg-stadium sm:px-12">
                    <div className="flex flex-col w-full max-w-6xl mx-auto grow">
                        <Header />
                        <main className="grow">{children}</main>
                        <Footer />
                    </div>
                </div>
            </body>
        </html>
    );
}
