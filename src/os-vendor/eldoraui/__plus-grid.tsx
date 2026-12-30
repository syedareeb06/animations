export function PlusGrid({ className = '', children }: { className?: string; children?: React.ReactNode }) { return <div className={`relative ${className}`}>{children}</div>; }
export function PlusGridRow({ className = '', children }: { className?: string; children?: React.ReactNode }) { return <div className={`flex items-center ${className}`}>{children}</div>; }
export function PlusGridItem({ className = '', children }: { className?: string; children?: React.ReactNode }) { return <div className={`px-3 py-2 ${className}`}>{children}</div>; }
