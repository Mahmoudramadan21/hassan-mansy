import Link from "next/link";
type Props = { href: string; variant?: "primary" | "ghost" | "ghost-light" | "light"; children: React.ReactNode; external?: boolean };
export function Button({ href, variant = "primary", children, external }: Props) {
  const cls = `btn btn-${variant}`;
  return external
    ? <a className={cls} href={href} target="_blank" rel="noopener noreferrer">{children}</a>
    : <Link className={cls} href={href}>{children}</Link>;
}
