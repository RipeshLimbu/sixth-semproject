// Reusable Loading Spinner component
export default function Spinner({ size = 'md', className = '' }) {
    const sizes = {
        sm: 'w-4 h-4',
        md: 'w-6 h-6',
        lg: 'w-8 h-8',
        xl: 'w-12 h-12',
    };

    return (
        <div className={`inline-block animate-spin rounded-full border-4 border-solid border-blue-200 border-r-blue-500 ${sizes[size]} ${className}`} />
    );
}

// Loading State component with message
export function LoadingState({ message = 'Loading...', className = '' }) {
    return (
        <div className={`flex flex-col items-center justify-center py-20 ${className}`}>
            <Spinner size="lg" className="mb-4" />
            <p className="text-gray-500 text-lg">{message}</p>
        </div>
    );
}
