import type { Metadata } from 'next';
import { ServeisExternsContent } from './components/ServeisExternsContent';

export const metadata: Metadata = {
    title: 'Serveis Externs',
    description: "Sessions d'artteràpia i monogràfics d'arts plàstiques per a centres educatius, ajuntaments, hospitals, residències, centres culturals i entitats socials.",
    alternates: { canonical: '/serveis-externs' },
};

export default function ServeisExterns() {
    return <ServeisExternsContent />;
}
