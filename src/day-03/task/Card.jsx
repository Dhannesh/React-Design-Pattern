const Card = ({ children }) => {
  return (
    <div className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg transition hover:shadow-xl">
      {children}
    </div>
  );
};
const CardHeader = ({ children }) => {
  return <div className="border-b border-gray-100 px-6 py-4">{children}</div>;
};

const CardImage = ({ src, alt }) => {
  return <img src={src} alt={alt} className="h-60 w-full object-cover" />;
};
const CardBody = ({ children }) => {
  return <div className="space-y-4 px-6 py-5">{children}</div>;
};

const CardFooter = ({ children }) => {
  return (
    <div className="flex gap-3 border-t border-gray-100 bg-gray-50 px-6 py-4">
      {children}
    </div>
  );
};

Card.Image = CardImage;
Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;
export default Card;
