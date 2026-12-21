import MaintHistoryTable from "#customs/tables/MaintHistoryTable.tsx";
import { useGarageContext } from "../../context/garage/garage-context";
import GarageTable from "./components/GarageTable";

export default function DashboardPage() {
  const { maintenance } = useGarageContext();

  return (
    <section id="dashboard" className="flex flex-col size-full p-4 gap-4">
      <GarageTable />
      <div className="flex flex-col w-full h-full">
        <h2 className="font-semibold text-lg">Maintenance History</h2>
        <MaintHistoryTable history={maintenance} />
      </div>
    </section>
  );
}
