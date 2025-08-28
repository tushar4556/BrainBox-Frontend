export interface IconProps {
    size: "sm" | "md" | "lg";
    onClick?: () => void;
}

export const IconVariants = {
    sm: "size-2",
    md: "size-5",
    lg: "size-9",
}