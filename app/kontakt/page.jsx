import { FeedbackForm } from 'components/feedback-form';

export const metadata = {
    title: 'Kontakt',
    description: 'Kontaktujte BVB Fanclub Česko.'
};

export default function ContactPage() {
    return (
        <section className="flex flex-col gap-8 max-w-2xl mx-auto w-full">
            <h1 className="text-5xl font-black uppercase text-primary mb-6 text-center">Kontakt</h1>
            <p className="text-center text-neutral-400 mb-8">
                Máte dotazy ohledně členství, výjezdů nebo prostě chcete pokecat o BVB? Napište nám!
            </p>
            
            <div className="bg-neutral-900 p-8 rounded-lg border border-neutral-800 mb-8 text-center space-y-4">
                <div>
                    <strong className="block text-primary text-sm uppercase mb-1">E-mail</strong>
                    <a href="mailto:info@bvb-cz.cz" className="text-white hover:text-primary transition-colors text-lg">info@bvb-cz.cz</a>
                </div>
                <div>
                    <strong className="block text-primary text-sm uppercase mb-1">Facebook</strong>
                    <a href="#" className="text-white hover:text-primary transition-colors text-lg">BVB Fanclub Česko</a>
                </div>
            </div>

            <FeedbackForm />
        </section>
    );
}
