import type { Metadata } from 'next';
import { servicesData } from '@/app/_lib/servicesData';
import headerImg from './assets/images/taller_dels_sentits_artterapia.jpg';
import angel1 from './assets/images/angel_1.jpg';
import angel2 from './assets/images/angel_2.jpg';
import { 
    HeroSection, 
    LongDescription,
    MoreContentSection, 
    QuestionCarousel,
    DisclaimerSection,
    ReviewsSection,
    StaticQuote,
    VideoLink,
} from '@/app/(serveis)/components';
import {
    RestArtterapia,
} from './components/RestArtterapia';
import { carouselImages } from '@/app/(serveis)/artterapia/lib/carouselImages';
import { ImageCarousel } from '@/app/(serveis)/components';
import { RoundHeaderImage } from '@/app/_components/RoundHeaderImage';

export const metadata: Metadata = {
    title: 'Artteràpia',
    description: "Acompanyem les persones en els seus processos vitals a través de les eines de l'Art. Sessions individuals i en grups reduïts a Vilanova i la Geltrú.",
    alternates: { canonical: '/artterapia' },
};

export default function Artterapia() {
    const service = servicesData[0]; // artterapia

    return (
        <main className={`${service.bgColor} py-10 px-4 sm:px-6 md:px-10 mt-18 min-h-screen`}>
            <div className="max-w-5xl mx-auto">
                <HeroSection title={service.title} subtitle={service.subtitle} />

                <RoundHeaderImage src={headerImg} alt="Artterapia - Taller dels Sentits" />

                {service.quote && <StaticQuote quote={service.quote} />}

                <LongDescription longDescription={service.longDescription} />
                
                {service.moreContent.link && <VideoLink link={service.moreContent.link} />}

                <RestArtterapia rest={service.rest!} />

                <QuestionCarousel questions={service.questions} />

                <ImageCarousel images={carouselImages} />

                <MoreContentSection 
                    moreContent={service.moreContent} 
                    images={[
                        { src: angel1.src, alt: 'Àngel 1' },
                        { src: angel2.src, alt: 'Àngel 2' }
                    ]}
                />
                
                <ReviewsSection reviews={service.reviews!} />
                
                <DisclaimerSection disclaimer={service.disclaimer} />
            </div>
        </main>
    );
}
