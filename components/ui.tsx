import { clsx } from "clsx";
import { ReactNode } from "react";

type CardProps = {
  title?: string;
  children: ReactNode;
  className?: string;
};

export const Card = ({ title, children, className }: CardProps) => {
  return (
    <section className={clsx("rounded-2xl border border-slate-200 bg-white p-5 shadow-soft", className)}>
      {title ? <h2 className="mb-4 text-base font-semibold text-slate-900">{title}</h2> : null}
      {children}
    </section>
  );
};

export const Label = ({ htmlFor, text }: { htmlFor: string; text: string }) => (
  <label htmlFor={htmlFor} className="mb-1 block text-sm font-medium text-slate-700">
    {text}
  </label>
);

export const ErrorText = ({ message }: { message?: string }) =>
  message ? <p className="mt-1 text-xs text-rose-600">{message}</p> : null;
