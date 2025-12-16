import React from 'react';
import styles from './Button.module.css';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
    size?: 'small' | 'medium' | 'large';
    fullWidth?: boolean;
    loading?: boolean;
    children: React.ReactNode;
    as?: 'button' | 'a';
    href?: string;
}

export const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    size = 'medium',
    fullWidth = false,
    loading = false,
    children,
    className = '',
    disabled,
    as = 'button',
    href,
    ...props
}) => {
    const classNames = [
        styles.button,
        styles[variant],
        styles[size],
        fullWidth ? styles.fullWidth : '',
        loading ? styles.loading : '',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    const isDisabled = disabled || loading;

    if (as === 'a' && href) {
        return (
            <a
                href={href}
                className={classNames}
                aria-disabled={isDisabled}
                {...(props as any)}
            >
                {children}
            </a>
        );
    }

    return (
        <button
            className={classNames}
            disabled={isDisabled}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
