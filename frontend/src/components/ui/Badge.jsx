// Reusable Badge component
export default function Badge({
    children,
    variant = 'info',
    className = '',
    ...props
}) {
    const variants = {
        info: 'bg-blue-100 text-blue-700',
        success: 'bg-green-100 text-green-700',
        warning: 'bg-yellow-100 text-yellow-700',
        error: 'bg-red-100 text-red-700',
    };

    return (
        <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </span>
    );
}

// Status Badge component for booking/status indicators
export function StatusBadge({ status, className = '' }) {
    const statusConfig = {
        pending: { variant: 'warning', label: 'Pending' },
        approved: { variant: 'success', label: 'Approved' },
        rejected: { variant: 'error', label: 'Rejected' },
        cancelled: { variant: 'error', label: 'Cancelled' },
    };

    const config = statusConfig[status] || { variant: 'info', label: status };

    return (
        <Badge variant={config.variant} className={className}>
            {config.label}
        </Badge>
    );
}
