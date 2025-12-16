import React from 'react';
import styles from './Card.module.css';

export interface CardProps {
    children: React.ReactNode;
    padding?: 'compact' | 'normal' | 'spacious';
    elevation?: 'flat' | 'elevated' | 'floating';
    interactive?: boolean;
    className?: string;
    onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
    children,
    padding = 'normal',
    elevation = 'elevated',
    interactive = false,
    className = '',
    onClick,
}) => {
    const classNames = [
        styles.card,
        styles[padding],
        styles[elevation],
        interactive ? styles.interactive : '',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <div className={classNames} onClick={onClick}>
            {children}
        </div>
    );
};

export default Card;
