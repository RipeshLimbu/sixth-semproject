// Reusable Card component
export default function Card({
    children,
    className = '',
    hover = false,
    padding = 'md',
    ...props
}) {
    const paddingSizes = {
        none: '',
        sm: 'p-3',
        md: 'p-6',
        lg: 'p-8',
    };

    return (
        <div
            className={`bg-white rounded-xl shadow-md ${paddingSizes[padding]} ${
                hover ? 'hover:shadow-lg hover:-translate-y-1 transition-all duration-200' : ''
            } ${className}`}
            {...props}
        >
            {children}
        </div>
    );
}

// Card Header
export function CardHeader({ children, className = '' }) {
    return (
        <div className={`border-b border-gray-200 pb-4 mb-4 ${className}`}>
            {children}
        </div>
    );
}

// Card Title
export function CardTitle({ children, className = '' }) {
    return (
        <h3 className={`text-lg font-semibold text-gray-900 ${className}`}>
            {children}
        </h3>
    );
}

// Card Content
export function CardContent({ children, className = '' }) {
    return (
        <div className={`${className}`}>
            {children}
        </div>
    );
}

// Card Footer
export function CardFooter({ children, className = '' }) {
    return (
        <div className={`border-t border-gray-200 pt-4 mt-4 ${className}`}>
            {children}
        </div>
    );
}
