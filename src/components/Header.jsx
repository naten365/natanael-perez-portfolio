// Importing React library to create a functional component
import { useState, useEffect } from "react";

// Externalized data → easy maintenance
const navLinks = [
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Philosophy", href: "#philosophy" }
];

function Header() {

    // State variables to manage scroll position, menu state, and active navigation link
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeNav, setActiveNav] = useState("");
    const [visible, setVisible] = useState(false);

    useEffect(() => {
      const t = setTimeout(() => setVisible(true), 0);
      return () => clearTimeout(t);
    }, []);

    // Effect hook to add a scroll event listener that updates the 'scrolled' state based on the scroll position
    useEffect(() => {
        // It gets the current scrool position and  updates the 'scrolled' state to true if the scroll position is greater than 10 pixels, otherwise it sets it to false.
        const onScroll = () => setScrolled(window.scrollY > 10);
        // Adding the scroll event listener to the window object with passive option for better performance
        window.addEventListener("scroll", onScroll, { passive: true });
        // Removing the scroll event listener when the component unmounts
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Effect hook to add a resize event listener that checks the window's inner width and updates the 'menuOpen' state accordingly
    useEffect(() => {
        // It adds a resize event listener to the window object that checks if the window's inner width is greater than or equal to 768 pixels. If it is, it sets the 'menuOpen' state to false, effectively closing the menu on larger screens.
        const onResize = () => { if (window.innerWidth >= 768) setMenuOpen(false); };
        // Adding the resize event listener to the window object
        window.addEventListener("resize", onResize);
        // Removing the resize event listener when the component unmounts to prevent memory leaks
        return () => window.removeEventListener("resize", onResize);
    }, []);


    return (
        // Header section with a title and navigation links
        <header className={`sticky top-0 z-50 w-full border-b border-gray-200 bg-white transition-all duration-700 ${scrolled ? "shadow-[0_4px_12px_rgba(0,0,0,0.08)" : ""} ${visible ? "opacity-100" : "opacity-0"}`}>
            {/* Header content */}
            <div className="mx-auto flex not-[]:max-w-7xl items-center justify-between px-6 py-4 md:px-12">
                
                {/* Title */}
                <a href="#" className="text-lg font-semibold tracking-tight text-gray-900 transition-opacity hover:opacity-70" aria-label="Home">
                    Natanael Pérez 
                </a>

                {/* Navigation links */}
                <nav className="hidden md:block" aria-label="Main navigation">
                    <ul className="flex items-center gap-1">
                        {/* Navigation links for desktop */}
                        {navLinks.map(({label, href}) => {
                            return (
                                // Each navigation link is rendered as a list item with an anchor tag. The anchor tag has an onClick handler that sets the active navigation link and applies conditional styling based on whether it is the active link or not.
                                <li key={label} >
                                    {/* Navigation link for desktop */}
                                    <a href={href} onClick={() => setActiveNav(href)}
                                        className={`
                                            relative rounded-md px-3 py-2 text-sm font-medium
                                            transition-colors duration-200
                                            ${activeNav === href
                                            ? "text-gray-900 after:absolute after:bottom-0 after:left-3 after:right-3 after:h-px after:bg-gray-900"
                                            : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
                                            }
                                        `}
                                        aria-current={activeNav === href ? "page" : undefined}
                                        >
                                        {label}
                                    </a>
                                </li>
                            )
                        })}
                    </ul>
                </nav>

                {/* CTA FOR DESKTOP */}
                <div className="flex items-center gap-3">

                    {/* Instagram button to contact */}
                    <a href="https://www.instagram.com/naten365"  rel="noopener noreferrer" className="hidden md:inline-flex items-center rounded-md bg-gray-900 px-4 py-2 text0-sm font-madium text-white transition-colors hover:bg-gray-700">
                        Follow me
                    </a>

                    {/* Button Mobile */}
                    {/* Hamburger — solo visible en mobile */}
                    <button onClick={() => setMenuOpen(!menuOpen)} className="inline-flex md:hidden items-center justify-center rounded-md p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
                        {/* Icono toggle sin librería externa */}
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            {menuOpen
                                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            }
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile Menu - Fullscreen */} 
            {menuOpen && (
                // Fullscreen mobile navigation menu that covers the entire viewport
                <div className="fixed inset-0 top-[64px] z-40 bg-white md:hidden animate-in fade-in duration-300">
                    <nav aria-label="Mobile navigation" className="flex flex-col h-full">
                        <ul className="flex flex-col gap-6 px-6 py-12">
                            {/* Navigation links for mobile */}
                            {navLinks.map(({ label, href }) => (
                                <li key={href}>
                                    {/* Navigation link for mobile - larger text for fullscreen view */}
                                    <a href={href} onClick={() => { setActiveNav(href); setMenuOpen(false); }} 
                                        className="block text-2xl font-semibold text-gray-900 hover:text-gray-600 transition-colors duration-200"
                                    >
                                        {label}
                                    </a>
                                </li>
                            ))}
                            {/* Hire me button */ }
                            <li className="pt-8">
                                <a href="https://www.instagram.com/naten365" target="_blank" onClick={() => setMenuOpen(false)} className="block rounded-lg bg-gray-900 px-6 py-4 text-center text-lg font-semibold text-white hover:bg-gray-700 transition-colors duration-200">
                                    Follow me
                                </a>
                            </li>
                        </ul>
                    </nav>
                </div>
            )}
        </header>
    )
}
// Exporting the Header component to be used in other parts of the application
export default Header;