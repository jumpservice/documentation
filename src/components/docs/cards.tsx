import Icon from "./icons";

// Cards 组件
const Cards = ({ children }) => {
  return (
    <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {children}
    </div>
  );
};

// Card 组件
const Card = ({ title, icon, href, xpack = false }) => {
  return (
    <a
      href={href}
      className="relative block overflow-hidden rounded-[12px] border border-hairline bg-canvas p-4 text-ink shadow-elev-1 transition duration-200 hover:-translate-y-1 hover:shadow-elev-2 dark:border-white/10 dark:bg-teal-deep dark:text-white"
    >
      <div className="flex items-center gap-4">
        {icon && <div>{icon}</div>}
        <h4 className="text-[15px] font-bold">{title}</h4>
      </div>

      {xpack && (
        <div className="absolute right-2 top-1">
          <Icon name="xpack" />
        </div>
      )}
    </a>
  );
};

export { Cards, Card };
