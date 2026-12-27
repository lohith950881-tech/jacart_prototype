export default function StatusBadge({ variant = 'info', children, className = '' }) {
  const styles = {
    success: {
      container: 'bg-[#EAF7ED] text-[#155724]',
      dot: 'bg-[#218838]',
    },
    warning: {
      container: 'bg-[#FEF3C7] text-[#92400E]',
      dot: 'bg-[#B36205]',
    },
    error: {
      container: 'bg-[#FCEBEC] text-[#9E1C28]',
      dot: 'bg-[#DC3545]',
    },
    info: {
      container: 'bg-[#ECF0FF] text-[#00458F]',
      dot: 'bg-[#0071E3]',
    },
    neutral: {
      container: 'bg-[#F5F5F7] text-[#6E6E73]',
      dot: 'bg-[#6E6E73]',
    },
  };

  const current = styles[variant] || styles.info;

  return (
    <span
      role="status"
      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium leading-4 ${current.container} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${current.dot}`} aria-hidden="true" />
      <span>{children}</span>
    </span>
  );
}

export function getStockBadgeVariant(stock, threshold = 5) {
  if (stock <= 0) return { variant: 'error', label: 'Out of stock' };
  if (stock <= threshold) return { variant: 'warning', label: `Low stock (${stock} left)` };
  return { variant: 'success', label: 'In stock' };
}

export function getOrderStatusVariant(status) {
  switch (status) {
    case 'Delivered':
      return 'success';
    case 'Confirmed':
    case 'Shipped':
      return 'info';
    case 'Pending':
    case 'Processing':
      return 'warning';
    case 'Cancelled':
      return 'error';
    default:
      return 'neutral';
  }
}
