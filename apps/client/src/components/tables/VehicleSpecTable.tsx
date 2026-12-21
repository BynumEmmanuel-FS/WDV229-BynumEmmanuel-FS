import * as Table from "#components/ui/table";
import { fromSpaghettiText } from "@repo/shared/normalize/spaghetti-text";
import type {
  GetGarageSpecsRoute,
  SearchVehicleRoute,
} from "@repo/shared/schemas/vehicle/routes";
import * as z from "zod/v4";

export type VehicleSpecTableProperties = {
  className?: string;
  specs: z.infer<
    typeof GetGarageSpecsRoute.output | typeof SearchVehicleRoute.output
  >[number];
};

const VehicleSpecTable = ({ specs, ...rest }: VehicleSpecTableProperties) => {
  const SpecCatagoryTitle = ({ label }: { label: string }) => {
    return (
      <Table.TableRow className="bg-slate-100">
        <Table.TableCell colSpan={7} className="font-bold">
          {fromSpaghettiText(label)}
        </Table.TableCell>
      </Table.TableRow>
    );
  };

  const SpecRow = ({
    label,
    value,
  }: {
    label: string;
    value: string | Array<string>;
  }) => {
    return (
      <Table.TableRow>
        <Table.TableCell className="font-semibold">
          {fromSpaghettiText(label)}
        </Table.TableCell>
        <Table.TableCell>
          {Array.isArray(value) ? value.join(", ") : value}
        </Table.TableCell>
      </Table.TableRow>
    );
  };

  return (
    <Table.Table {...rest}>
      <Table.TableHeader>
        <Table.TableRow className="bg-slate-200 **:font-black">
          <Table.TableHead className="w-2/7 font-bold">
            Specification
          </Table.TableHead>
          <Table.TableHead className="w-5/7 font-bold">Value</Table.TableHead>
        </Table.TableRow>
      </Table.TableHeader>
      <Table.TableBody>
        {Object.entries(specs).map(([category, record]) => (
          <>
            <SpecCatagoryTitle key={category} label={category} />
            {typeof record === "string" ? (
              <Table.TableRow>
                <Table.TableCell colSpan={2}>{record}</Table.TableCell>
              </Table.TableRow>
            ) : Array.isArray(record) ? (
              record.map(({ category, name }) => (
                <SpecRow key={category + name} label={category} value={name} />
              ))
            ) : (
              Object.entries(record).map(([label, value]) => (
                <SpecRow
                  key={label + value}
                  label={label}
                  value={String(value)}
                />
              ))
            )}
          </>
        ))}
      </Table.TableBody>
    </Table.Table>
  );
};

export default VehicleSpecTable;
