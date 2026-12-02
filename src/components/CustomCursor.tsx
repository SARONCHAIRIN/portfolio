import { useEffect } from 'react';

export default function CustomCursor() {
    useEffect(() => {
        // Desktop only
        if (
            window.matchMedia('(pointer: coarse)').matches ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
            return;
        }

        const dot = document.createElement('div');
        const ring = document.createElement('div');

        dot.className = 'custom-cursor cursor-dot';
        ring.className = 'custom-cursor cursor-ring';

        document.body.appendChild(dot);
        document.body.appendChild(ring);

        let mouseX = 0;
        let mouseY = 0;
        let ringX = 0;
        let ringY = 0;
        let animationId: number;

        const handleMouseMove = (e: MouseEvent) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            dot.style.left = `${mouseX}px`;
            dot.style.top = `${mouseY}px`;

            dot.style.opacity = '1';
            ring.style.opacity = '1';
        };

        const animate = () => {
            ringX += (mouseX - ringX) * 0.15;
            ringY += (mouseY - ringY) * 0.15;

            ring.style.left = `${ringX}px`;
            ring.style.top = `${ringY}px`;

            animationId = requestAnimationFrame(animate);
        };

        const handleMouseLeave = () => {
            dot.style.opacity = '0';
            ring.style.opacity = '0';
        };

        const handleMouseEnter = () => {
            dot.style.opacity = '1';
            ring.style.opacity = '1';
        };

        const handleHover = (e: MouseEvent) => {
            const target = e.target as HTMLElement;

            const interactive = target.closest(
                'a, button, input, textarea, select, [role="button"]'
            );

            ring.classList.toggle('cursor-hover', !!interactive);
        };

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseover', handleHover);
        document.addEventListener('mouseleave', handleMouseLeave);
        document.addEventListener('mouseenter', handleMouseEnter);

        animate();

        return () => {
            cancelAnimationFrame(animationId);

            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseover', handleHover);
            document.removeEventListener('mouseleave', handleMouseLeave);
            document.removeEventListener('mouseenter', handleMouseEnter);

            dot.remove();
            ring.remove();
        };
    }, []);

    return null;
}