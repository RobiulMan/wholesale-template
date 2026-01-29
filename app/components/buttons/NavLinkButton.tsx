import Link from 'next/dist/client/link';

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href}>
      <span className="dark:hover:text-[#6cd687] hover:text-[#6cd687] px-3 py-2 dark:text-white text-slate-900 hover:text-[#6cd687] transition-colors duration-200 rounded-lg hover:bg-slate-800/50 block">
        {label}
      </span>
    </Link>
  );
}

function MobileNavLink({
  href,
  label,
  onClick,
}: {
  href: string;
  label: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
    >
      <span className="dark:hover:text-[#6cd687] hover:text-[#6cd687] px-4 py-2 dark:text-white text-slate-900 hover:text-text-[#6cd687] hover:bg-slate-800/50 rounded-lg transition-colors duration-200 block">
        {label}
      </span>
    </Link>
  );
}

export { MobileNavLink, NavLink };
