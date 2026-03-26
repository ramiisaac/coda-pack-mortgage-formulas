import { expect } from "chai";
import { pack } from "../pack";

describe("coda_mlo-i Pack", () => {
  describe("Pack export validation", () => {
    it("should export a valid pack object", () => {
      expect(pack).to.exist;
      expect(pack).to.be.an("object");
    });

    it("should have formulas and syncTables properties", () => {
      expect(pack).to.have.property("formulas");
      expect(pack).to.have.property("syncTables");
    });
  });

  describe("Pack structure", () => {
    it("should have formulas registered", () => {
      expect(pack.formulas).to.be.an("array");
      expect(pack.formulas!.length).to.be.greaterThan(0);
    });

    it("should have sync tables registered", () => {
      expect(pack.syncTables).to.be.an("array");
      expect(pack.syncTables!.length).to.be.greaterThan(0);
    });

    it("should have the AmortizationSchedules sync table", () => {
      const amortizationTable = pack.syncTables!.find(
        (t) => t.name === "AmortizationSchedules",
      );
      expect(amortizationTable).to.exist;
    });

    it("should have the Deals sync table", () => {
      const dealsTable = pack.syncTables!.find((t) => t.name === "Deals");
      expect(dealsTable).to.exist;
    });

    it("should have column formats registered", () => {
      expect(pack.formats).to.be.an("array");
      expect(pack.formats!.length).to.be.greaterThan(0);
    });

    it("should include formatting formulas", () => {
      const formulaNames = pack.formulas!.map((f) => f.name);
      expect(formulaNames).to.include("FormatCurrency");
      expect(formulaNames).to.include("FormatPercentage");
      expect(formulaNames).to.include("FormatRate");
    });

    it("should include Currency column format", () => {
      const currencyFormat = pack.formats!.find((f) => f.name === "Currency");
      expect(currencyFormat).to.exist;
      expect(currencyFormat!.formulaName).to.equal("FormatCurrency");
    });

    it("should include Percentage column format", () => {
      const pctFormat = pack.formats!.find((f) => f.name === "Percentage");
      expect(pctFormat).to.exist;
      expect(pctFormat!.formulaName).to.equal("FormatPercentage");
    });

    it("should include Rate column format", () => {
      const rateFormat = pack.formats!.find((f) => f.name === "Rate");
      expect(rateFormat).to.exist;
      expect(rateFormat!.formulaName).to.equal("FormatRate");
    });

    it("each formula should have a name and description", () => {
      for (const formula of pack.formulas!) {
        expect(formula.name).to.be.a("string").and.not.be.empty;
        expect(formula.description).to.be.a("string").and.not.be.empty;
      }
    });

    it("each sync table should have an identity name and schema", () => {
      for (const table of pack.syncTables!) {
        expect(table.identityName).to.be.a("string").and.not.be.empty;
        expect(table.schema).to.exist;
      }
    });
  });
});
