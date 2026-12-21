import GarageTable from "./components/GarageTable";
import MaintenanceTable from "./components/MaintenanceTable.tsx";

export default function DashboardPage() {
  return (
    <section id="dashboard" className="flex flex-col size-full p-4 gap-4">
      <GarageTable />
      <MaintenanceTable />
    </section>
  );
}
