export default function Card({ children, className = '', hoverable = false }) {
  return (
    <div 
      className={`
        bg-white rounded-xl shadow-md overflow-hidden 
        ${hoverable ? 'transition-all duration-300 hover:shadow-xl hover:-translate-y-1' : ''} 
        ${className}
      `}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '' }) {
  return <div className={`p-4 border-b ${className}`}>{children}</div>;
}

export function CardBody({ children, className = '' }) {
  return <div className={`p-4 ${className}`}>{children}</div>;
}

export function CardFooter({ children, className = '' }) {
  return <div className={`p-4 border-t bg-gray-50 ${className}`}>{children}</div>;
}
