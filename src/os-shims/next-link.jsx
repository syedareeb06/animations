export default function Link({ href = '#', children, onClick, ...props }) {
  return (
    <a
      href={href}
      onClick={e => {
        if (href === '#' || href?.startsWith('/')) e.preventDefault();
        onClick?.(e);
      }}
      {...props}
    >
      {children}
    </a>
  );
}
