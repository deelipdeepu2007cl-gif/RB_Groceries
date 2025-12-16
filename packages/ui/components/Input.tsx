import React from 'react';
import styles from './Input.module.css';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    success?: string;
    helperText?: string;
    icon?: React.ReactNode;
    inputSize?: 'small' | 'medium' | 'large';
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    (
        {
            label,
            error,
            success,
            helperText,
            icon,
            inputSize = 'medium',
            className = '',
            id,
            ...props
        },
        ref
    ) => {
        const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
        const hasError = !!error;
        const hasSuccess = !!success && !hasError;

        const wrapperClasses = [
            styles.inputWrapper,
            hasError ? styles.error : '',
            hasSuccess ? styles.success : '',
        ]
            .filter(Boolean)
            .join(' ');

        const inputClasses = [
            styles.input,
            icon ? styles.withIcon : '',
            inputSize !== 'medium' ? styles[inputSize] : '',
            className,
        ]
            .filter(Boolean)
            .join(' ');

        const displayHelperText = error || success || helperText;

        return (
            <div className={wrapperClasses}>
                {label && (
                    <label htmlFor={inputId} className={styles.label}>
                        {label}
                    </label>
                )}
                <div style={{ position: 'relative' }}>
                    {icon && <span className={styles.icon}>{icon}</span>}
                    <input ref={ref} id={inputId} className={inputClasses} {...props} />
                </div>
                {displayHelperText && (
                    <span className={styles.helperText}>{displayHelperText}</span>
                )}
            </div>
        );
    }
);

Input.displayName = 'Input';

export default Input;
