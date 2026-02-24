'use client';

import { useState } from 'react';
import { Alert } from './alert';
import { Card } from './card';

export function FeedbackForm() {
    const [status, setStatus] = useState(null);
    const [error, setError] = useState(null);

    const handleFormSubmit = async (event) => {
        event.preventDefault();
        try {
            setStatus('pending');
            setError(null);
            const myForm = event.target;
            const formData = new FormData(myForm);
            const res = await fetch('/__forms.html', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams(formData).toString()
            });
            if (res.status === 200) {
                setStatus('ok');
            } else {
                setStatus('error');
                setError(`${res.status} ${res.statusText}`);
            }
        } catch (e) {
            setStatus('error');
            setError(`${e}`);
        }
    };

    return (
        <div className="w-full">
            <Card title="Napište nám" className="!bg-neutral-900 !text-white border border-neutral-800">
                <form name="feedback" onSubmit={handleFormSubmit} className="flex flex-col gap-4 align-center">
                    <input type="hidden" name="form-name" value="feedback" />
                    <input name="name" type="text" placeholder="Jméno" required className="input bg-neutral-800 border-neutral-700 text-white placeholder-neutral-500 focus:border-primary" />
                    <input name="email" type="email" placeholder="Email (volitelný)" className="input bg-neutral-800 border-neutral-700 text-white placeholder-neutral-500 focus:border-primary" />
                    <textarea name="message" placeholder="Zpráva" required className="input bg-neutral-800 border-neutral-700 text-white placeholder-neutral-500 focus:border-primary min-h-[100px]" />
                    <button className="btn bg-primary text-black hover:bg-white" type="submit" disabled={status === 'pending'}>
                        Odeslat
                    </button>
                    {status === 'ok' && <Alert type="success">Odesláno!</Alert>}
                    {status === 'error' && <Alert type="error">{error}</Alert>}
                </form>
            </Card>
        </div>
    );
}
