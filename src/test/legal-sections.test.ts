import {describe, expect, it} from "vitest";

import {toLegalSections} from "@/components/legal/legal-sections";

describe("toLegalSections", () => {
  it("keeps the policy's section and paragraph order", () => {
    expect(toLegalSections({
      first: {heading: "Datos", paragraphs: {first: "Cuenta", second: "Gastos"}},
      second: {heading: "Eliminación", paragraphs: {first: "Confirmación"}}
    })).toEqual([
      {heading: "Datos", paragraphs: ["Cuenta", "Gastos"]},
      {heading: "Eliminación", paragraphs: ["Confirmación"]}
    ]);
  });
});
