import Link from 'next/link';
import { FadeInView } from '@/app/_components/FadeInView';

interface VideoLinkProps {
    link: {
        intro: string;
        label: string;
        href: string;
        after?: string;
    };
}

/* Sobre fons clar (bg-lilac) l'enllaç va en text-shakespeare: el text-lilac
   que feia servir dins del bloc desplegable blau hi seria invisible. */
export const VideoLink = ({ link }: VideoLinkProps) => {
    return (
        <FadeInView as="section" className="mb-12">
            <p className="text-sm sm:text-base lg:text-lg leading-relaxed text-center">
                {link.intro}{' '}
                <Link
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-shakespeare! underline underline-offset-4 font-semibold hover:text-scampi! transition-colors"
                >
                    {link.label}
                </Link>
                {link.after && `. ${link.after}`}
            </p>
        </FadeInView>
    );
};
