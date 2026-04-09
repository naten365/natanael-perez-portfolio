import { useEffect, useRef, useState } from "react";

/**
 * Hook que detecta cuando un elemento entra al viewport
 * y activa la animación de fade-in
 */
export function useInView() {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Dejar de observar después de que entra (solo animar una vez)
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1, // Trigger cuando 10% del elemento es visible
        rootMargin: '0px 0px -50px 0px' // Inicia un poco antes de llegar al final
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return [ref, isVisible];
}
