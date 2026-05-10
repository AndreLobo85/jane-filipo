import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  id?: string;
};

export default function Section({ children, className = "", id }: Props) {
  return (
    <section id={id} className={`mx-auto max-w-[1320px] px-6 lg:px-10 ${className}`}>
      {children}
    </section>
  );
}
