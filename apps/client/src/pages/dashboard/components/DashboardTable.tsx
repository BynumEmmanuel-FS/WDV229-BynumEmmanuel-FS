import { cn } from "cn";

export interface DashboardTableProperties {
  title?: string;
  className?: string;
  children: React.ReactNode;
}

export default function DashboardTable({
  title,
  className,
  children,
}: DashboardTableProperties) {
  return (
    <div className={cn("flex flex-col w-full", className)}>
      {title && <h2 className="font-semibold text-lg">{title}</h2>}
      {children}
    </div>
  );
}
