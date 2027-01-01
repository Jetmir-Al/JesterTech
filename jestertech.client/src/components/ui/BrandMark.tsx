import "./brandMark.css";

interface BrandMarkProps {
    className?: string;
}

const BrandMark = ({ className = "" }: BrandMarkProps) => (
    <svg
        viewBox="0 0 64 64"
        className={`brand-mark ${className}`.trim()}
        aria-hidden="true"
        focusable="false"
    >
        <path
            d="M32 7 C25 12 15 11 8 19 C14 21 18 25 20 31 L32 23 Z"
            fill="var(--color-primary)"
            stroke="var(--color-accent)"
            strokeWidth="1"
        />
        <path
            d="M32 7 C39 12 49 11 56 19 C50 21 46 25 44 31 L32 23 Z"
            fill="var(--color-ink)"
            stroke="var(--color-accent)"
            strokeWidth="1"
        />
        <path
            d="M32 4 C28 11 28 17 32 23 C36 17 36 11 32 4 Z"
            fill="var(--color-primary)"
            stroke="var(--color-accent)"
            strokeWidth="1"
        />
        <circle cx="8" cy="21" r="3.5" fill="var(--color-accent)" />
        <circle cx="56" cy="21" r="3.5" fill="var(--color-accent)" />
        <circle cx="32" cy="4" r="2.5" fill="var(--color-accent)" />
        <path
            d="M20 25 C20 43 25 53 32 58 L32 25 Z"
            fill="var(--color-bone)"
            stroke="var(--color-accent)"
            strokeWidth="1"
        />
        <path
            d="M44 25 C44 43 39 53 32 58 L32 25 Z"
            fill="var(--color-ink)"
            stroke="var(--color-accent)"
            strokeWidth="1"
        />
        <path d="M24 33 L29 36 L24 39 L22 36 Z" fill="var(--color-ink)" />
        <path d="M40 33 L35 36 L40 39 L42 36 Z" fill="var(--color-primary)" />
        <path d="M27 47 L32 45 L37 47 L32 50 Z" fill="var(--color-accent)" />
        <path d="M18 58 L24 54 L30 58 L24 62 Z" fill="var(--color-primary)" />
        <path d="M34 58 L40 54 L46 58 L40 62 Z" fill="var(--color-ink)" stroke="var(--color-accent)" strokeWidth="0.75" />
    </svg>
);

export default BrandMark;
