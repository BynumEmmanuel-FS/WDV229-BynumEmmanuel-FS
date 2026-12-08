import { Label } from "#components/ui/label";
import { Separator } from "#components/ui/separator";
import { useState } from "react";

type VehicleSpec = {
  title: string;
  value: string | number;
};

const ExampleSpecs: Array<VehicleSpec> = [
  { title: "VIN", value: "-" },
  { title: "Year", value: 2009 },
  { title: "Make", value: "Subaru" },
  { title: "Model", value: "WRX" },
];

export default function VehicleSpecPage() {
  const [specs] = useState<Array<VehicleSpec>>([]);

  return (
    <section
      id="vehicle-specs"
      className="flex flex-col justify-start items-center w-full h-full"
    >
      {specs.map((spec) => (
        <SpecRow {...spec} />
      ))}
      {specs.length === 0 && ExampleSpecs.map((spec) => <SpecRow {...spec} />)}
    </section>
  );
}

const SpecRow = ({ title, value }: VehicleSpec) => (
  <>
    <div className="grid grid-cols-[200px_auto] px-4 py-2 w-full justify-items-start items-center">
      <Label>{title}</Label>
      <p>{value}</p>
    </div>
    <Separator />
  </>
);
