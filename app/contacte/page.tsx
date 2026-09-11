import type { Metadata } from 'next';
import { ContactForm } from './components/ContactForm';

export const metadata: Metadata = {
    title: 'Contacta',
    description: "Contacta amb el Taller dels Sentits, centre d'artteràpia i expressió plàstica a Vilanova i la Geltrú. Escriu-nos per a sessions individuals, grups o serveis externs.",
    alternates: { canonical: '/contacte' },
};

export default function Contacte() {
    return <ContactForm />;
}
