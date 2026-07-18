import { Link } from 'react-router-dom';

export default function Breadcrumb({ items }) {
    return (
        <nav className="flex items-center gap-2 font-montserrat text-xs tracking-wider">
            {items.map((item, index) => (
                <span key={index} className="flex items-center gap-2">
                    {index > 0 && (
                        <span className="material-icons text-outline text-sm">chevron_right</span>
                    )}
                    {item.to ? (
                        <Link
                            to={item.to}
                            className="text-on-surface-variant hover:text-gold transition-colors duration-300 uppercase"
                        >
                            {item.label}
                        </Link>
                    ) : (
                        <span className="text-gold uppercase">{item.label}</span>
                    )}
                </span>
            ))}
        </nav>
    );
}
