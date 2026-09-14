import { usePathname } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { useScroll, useMotionValueEvent, useMotionValue, animate } from "motion/react";

export const useHeader = () => {
    const headerY = useMotionValue(0);
    const headerOpacity = useMotionValue(1);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    // Un sol identificador per a tots els desplegables: obrir-ne un tanca
    // l'altre sense logica extra.
    const [openMenu, setOpenMenu] = useState<'serveis' | 'legal' | null>(null);
    const servicesRef = useRef<HTMLLIElement>(null);
    const legalRef = useRef<HTMLLIElement>(null);
    const pathname = usePathname();

    const isServicesOpen = openMenu === 'serveis';
    const isLegalOpen = openMenu === 'legal';

    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (current) => {
        const previous = scrollY.getPrevious() ?? 0;
        if (current > previous && current > 60) {
            animate(headerY, -100, { type: 'spring', stiffness: 300, damping: 30 });
            animate(headerOpacity, 0, { duration: 0.15 });
            if (isMenuOpen) setIsMenuOpen(false);
            if (openMenu) setOpenMenu(null);
        } else {
            animate(headerY, 0, { type: 'spring', stiffness: 300, damping: 30 });
            animate(headerOpacity, 1, { duration: 0.15 });
        }
    });

    // Close menus when route changes
    useEffect(() => {
        setIsMenuOpen(false);
        setOpenMenu(null);
    }, [pathname]);

    // Cerrar el desplegable abierto al hacer click fuera (solo en desktop)
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const ref = openMenu === 'legal' ? legalRef : servicesRef;
            if (ref.current && !ref.current.contains(event.target as Node)) {
                setOpenMenu(null);
            }
        };

        // Solo activar el listener si el menú móvil NO está abierto
        if (openMenu && !isMenuOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [openMenu, isMenuOpen]);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
        setOpenMenu(null); // Cierra los desplegables al abrir/cerrar menu principal
    };

    const toggleServices = () => {
        setOpenMenu(prev => (prev === 'serveis' ? null : 'serveis'));
    };

    const toggleLegal = () => {
        setOpenMenu(prev => (prev === 'legal' ? null : 'legal'));
    };

    // setIsServicesOpen / setIsLegalOpen es mantenen amb la signatura booleana
    // que espera DropDown (nomes la crida amb false per tancar-se).
    const setIsServicesOpen = (value: boolean) => setOpenMenu(value ? 'serveis' : null);
    const setIsLegalOpen = (value: boolean) => setOpenMenu(value ? 'legal' : null);

    return {
        headerY,
        headerOpacity,
        setIsMenuOpen,
        toggleMenu,
        isMenuOpen,
        isServicesOpen,
        toggleServices,
        setIsServicesOpen,
        servicesRef,
        isLegalOpen,
        toggleLegal,
        setIsLegalOpen,
        legalRef,
    }
}