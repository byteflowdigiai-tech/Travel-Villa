import { useEffect, useRef } from "react";

interface Options {
    threshold?: number;
    rootMargin?: string;
    once?: boolean;
}

/**
 * Attach this ref to a container element.
 * Every child with class "reveal" automatically gets
 * class "revealed" when it scrolls into view.
 */
export function useScrollReveal(options: Options = {}) {
    const ref = useRef<HTMLElement | null>(null);
    const { threshold = 0.12, rootMargin = "0px", once = true } = options;

    useEffect(() => {
        const container = ref.current;
        if (!container) return;

        const targets = container.querySelectorAll<HTMLElement>(".reveal");

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("revealed");
                        if (once) observer.unobserve(entry.target);
                    } else if (!once) {
                        entry.target.classList.remove("revealed");
                    }
                });
            },
            { threshold, rootMargin }
        );

        targets.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, [threshold, rootMargin, once]);

    return ref;
}

/**
 * Single-element version — attach directly to one element.
 */
export function useReveal(options: Options = {}) {
    const ref = useRef<HTMLElement | null>(null);
    const { threshold = 0.15, rootMargin = "0px", once = true } = options;

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    el.classList.add("revealed");
                    if (once) observer.disconnect();
                } else if (!once) {
                    el.classList.remove("revealed");
                }
            },
            { threshold, rootMargin }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [threshold, rootMargin, once]);

    return ref as React.RefObject<HTMLElement>;
}
