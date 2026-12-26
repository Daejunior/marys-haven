import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'light';

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  icon?: boolean;
};

type LinkProps = CommonProps & { to: string };
type AnchorProps = CommonProps & { href: string };
type ButtonProps = CommonProps & {
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  disabled?: boolean;
};

type Props = LinkProps | AnchorProps | ButtonProps;

const styles: Record<Variant, string> = {
  primary: 'bg-forest text-ivory hover:bg-forest-700 border border-forest',
  secondary: 'bg-transparent text-forest border border-forest hover:bg-forest hover:text-ivory',
  ghost:
    'bg-transparent text-ivory border border-ivory/40 hover:border-ivory hover:bg-ivory hover:text-forest',
  light: 'bg-ivory text-forest border border-ivory hover:bg-gold hover:text-forest hover:border-gold',
};

const base =
  'group inline-flex items-center gap-3 px-7 py-4 text-[13px] uppercase tracking-widest font-medium transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]';

export function Button(props: Props) {
  const { children, variant = 'primary', className = '', icon = true } = props;
  const cls = `${base} ${styles[variant]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowUpRight
          size={16}
          className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </>
  );

  if ('to' in props) {
    return (
      <Link to={props.to} className={cls}>
        {content}
      </Link>
    );
  }

  if ('href' in props) {
    return (
      <a href={props.href} className={cls}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? 'button'}
      onClick={props.onClick}
      disabled={props.disabled}
      className={cls}
    >
      {content}
    </button>
  );
}