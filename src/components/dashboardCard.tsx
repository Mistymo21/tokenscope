type DashboardCardProps = {
  title: string;
  children: React.ReactNode;
};

export default function DashboardCard({
  title,
  children,
}: DashboardCardProps) {
  return (
    <div
      className="
        rounded-2xl
        border
        border-cyan-900
        backdrop-blur-sm 
        p-4
        mt-4
        shadow-[0_0_40px_rgba(6,182,212,0.08)]
      "
    >
      <div className="flex items-center gap-20 justify-between mb-4 ">
        <h2 className="text-sm font-semibold tracking-wide text-cyan-300">
          {title}
        </h2>

        <span className="h-2 w-2 rounded-full bg-cyan-400" />
      </div>

      {children}
    </div>
  );
}