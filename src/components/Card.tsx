interface CardProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
}

const Card = ({ title, children, className = "" }: CardProps) => {
  return (
    <div className={`bg-white rounded-2xl shadow-sm border border-gray-100 p-6 ${className}`}>
      {title && (
        <h2 className="text-base font-semibold text-gray-800 mb-3 tracking-tight">
          {title}
        </h2>
      )}
      <div>{children}</div>
    </div>
  );
};

export default Card;
