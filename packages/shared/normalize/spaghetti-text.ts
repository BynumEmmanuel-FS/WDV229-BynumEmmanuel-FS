import { titleCase } from "title-case"

export function fromSpaghettiText(text: string): string {
  return titleCase(text.split("_").join(" "));
}
