import * as coda from '@codahq/packs-sdk';

export function registerPropertyFormulas(pack: coda.PackDefinitionBuilder) {
  // Property Value Projections
  pack.addFormula({
    name: "PropertyValueProjections",
    description: "Project property value changes under different scenarios",
    parameters: [
      coda.makeParameter({ type: coda.ParameterType.Number, name: "currentValue", description: "Current property value" }),
      coda.makeParameter({ type: coda.ParameterType.Number, name: "annualAppreciation", description: "Expected annual appreciation rate (as decimal)" }),
      coda.makeParameter({ type: coda.ParameterType.Number, name: "yearsToProject", description: "Number of years to project" }),
      coda.makeParameter({ type: coda.ParameterType.Number, name: "marketVolatility", description: "Market volatility factor (0-1)", optional: true }),
    ],
    resultType: coda.ValueType.Object,
    schema: coda.makeObjectSchema({
      properties: {
        baseProjection: { 
          type: coda.ValueType.Array, 
          items: coda.makeObjectSchema({ 
            properties: {
              year: { type: coda.ValueType.Number },
              value: { type: coda.ValueType.Number },
              appreciationRate: { type: coda.ValueType.Number },
              volatilityImpact: { type: coda.ValueType.Number },
            }
          })
        },
        conservativeProjection: { 
          type: coda.ValueType.Array, 
          items: coda.makeObjectSchema({ 
            properties: {
              year: { type: coda.ValueType.Number },
              value: { type: coda.ValueType.Number },
              appreciationRate: { type: coda.ValueType.Number },
              volatilityImpact: { type: coda.ValueType.Number },
            }
          })
        },
        aggressiveProjection: { 
          type: coda.ValueType.Array, 
          items: coda.makeObjectSchema({ 
            properties: {
              year: { type: coda.ValueType.Number },
              value: { type: coda.ValueType.Number },
              appreciationRate: { type: coda.ValueType.Number },
              volatilityImpact: { type: coda.ValueType.Number },
            }
          })
        },
        totalAppreciation: { type: coda.ValueType.Number },
        averageAnnualGrowth: { type: coda.ValueType.Number },
      }
    }),
    execute: async function ([currentValue, annualAppreciation, yearsToProject, marketVolatility = 0.2]) {
      const baseProjection: any[] = [];
      const conservativeProjection: any[] = [];
      const aggressiveProjection: any[] = [];
      
      let baseValue = currentValue;
      let conservativeValue = currentValue;
      let aggressiveValue = currentValue;

      for (let year = 1; year <= yearsToProject; year++) {
        baseValue *= (1 + annualAppreciation);
        conservativeValue *= (1 + annualAppreciation * 0.75);
        aggressiveValue *= (1 + annualAppreciation * 1.25);
        
        const volatilityAdjustment = (Math.random() - 0.5) * marketVolatility;
        
        baseProjection.push({ 
          year, 
          value: baseValue * (1 + volatilityAdjustment), 
          appreciationRate: annualAppreciation, 
          volatilityImpact: volatilityAdjustment 
        });
        
        conservativeProjection.push({ 
          year, 
          value: conservativeValue * (1 + volatilityAdjustment * 0.75), 
          appreciationRate: annualAppreciation * 0.75, 
          volatilityImpact: volatilityAdjustment * 0.75 
        });
        
        aggressiveProjection.push({ 
          year, 
          value: aggressiveValue * (1 + volatilityAdjustment * 1.25), 
          appreciationRate: annualAppreciation * 1.25, 
          volatilityImpact: volatilityAdjustment * 1.25 
        });
      }

      const totalAppreciation = (baseValue - currentValue) / currentValue;
      const averageAnnualGrowth = Math.pow(1 + totalAppreciation, 1 / yearsToProject) - 1;

      return { 
        baseProjection, 
        conservativeProjection, 
        aggressiveProjection, 
        totalAppreciation, 
        averageAnnualGrowth 
      };
    }
  });

  // Insurance and Tax Calculations
  pack.addFormula({
    name: "CalculateInsuranceAndTaxes",
    description: "Calculate insurance and tax estimates",
    parameters: [
      coda.makeParameter({ type: coda.ParameterType.Number, name: "propertyValue", description: "Property value" }),
      coda.makeParameter({ type: coda.ParameterType.Number, name: "taxRate", description: "Annual property tax rate (as decimal or amount)" }),
      coda.makeParameter({ type: coda.ParameterType.Boolean, name: "isRateAmount", description: "Is tax rate an amount rather than percentage" }),
      coda.makeParameter({ type: coda.ParameterType.Number, name: "insuranceRate", description: "Annual insurance rate (as decimal or amount)" }),
      coda.makeParameter({ type: coda.ParameterType.Boolean, name: "isInsuranceAmount", description: "Is insurance rate an amount rather than percentage" }),
      coda.makeParameter({ type: coda.ParameterType.Boolean, name: "floodZone", description: "Is property in flood zone", optional: true }),
    ],
    resultType: coda.ValueType.Object,
    schema: coda.makeObjectSchema({
      properties: {
        annualTax: { type: coda.ValueType.Number },
        monthlyTax: { type: coda.ValueType.Number },
        annualInsurance: { type: coda.ValueType.Number },
        monthlyInsurance: { type: coda.ValueType.Number },
        floodInsurance: { type: coda.ValueType.Number },
        monthlyEscrow: { type: coda.ValueType.Number },
        projectedIncreases: { 
          type: coda.ValueType.Array, 
          items: coda.makeObjectSchema({ 
            properties: {
              year: { type: coda.ValueType.Number },
              projectedTax: { type: coda.ValueType.Number },
              projectedInsurance: { type: coda.ValueType.Number },
              projectedMonthlyEscrow: { type: coda.ValueType.Number },
            }
          })
        }
      }
    }),
    execute: async function ([propertyValue, taxRate, isRateAmount, insuranceRate, isInsuranceAmount, floodZone = false]) {
      const annualTax = isRateAmount ? taxRate : propertyValue * taxRate;
      const annualInsurance = isInsuranceAmount ? insuranceRate : propertyValue * insuranceRate;
      const monthlyTax = annualTax / 12;
      const monthlyInsurance = annualInsurance / 12;
      const floodInsurance = floodZone ? Math.min(propertyValue * 0.001, 1000) : 0;
      const monthlyEscrow = monthlyTax + monthlyInsurance + floodInsurance / 12;

      const projectedIncreases: any[] = [];
      let currentTax = annualTax;
      let currentInsurance = annualInsurance;

      for (let year = 1; year <= 5; year++) {
        currentTax *= 1.02; // 2% annual tax increase
        currentInsurance *= 1.03; // 3% annual insurance increase
        
        projectedIncreases.push({
          year,
          projectedTax: currentTax,
          projectedInsurance: currentInsurance,
          projectedMonthlyEscrow: (currentTax + currentInsurance + floodInsurance) / 12,
        });
      }

      return { 
        annualTax, 
        monthlyTax, 
        annualInsurance, 
        monthlyInsurance, 
        floodInsurance, 
        monthlyEscrow, 
        projectedIncreases 
      };
    }
  });
}
        monthlyInsurance: { type: coda.ValueType.Number },
        floodInsurance: { type: coda.ValueType.Number },
        monthlyEscrow: { type: coda.ValueType.Number },
        totalMonthlyPayment: { type: coda.ValueType.Number },
        projectedIncreases: {
          type: coda.ValueType.Array,
          items: coda.makeObjectSchema({
            properties: {
              year: { type: coda.ValueType.Number },
              projectedTax: { type: coda.ValueType.Number },
              projectedInsurance: { type: coda.ValueType.Number },
              projectedMonthlyEscrow: { type: coda.ValueType.Number },
            },
          }),
        },
      },
    }),
    execute: async function ([
      propertyValue, taxRate, isRateAmount, insuranceRate, isInsuranceAmount, floodZone = false
    ]) {
      const annualTax = isRateAmount ? taxRate : propertyValue * taxRate;
      const monthlyTax = annualTax / 12;

      const annualInsurance = isInsuranceAmount ? insuranceRate : propertyValue * insuranceRate;
      const monthlyInsurance = annualInsurance / 12;

      const floodInsurance = floodZone ? Math.min(propertyValue * 0.001, 1000) : 0;
      const monthlyFloodInsurance = floodInsurance / 12;

      const monthlyEscrow = monthlyTax + monthlyInsurance + monthlyFloodInsurance;

      const projectedIncreases = [];
      let currentTax = annualTax;
      let currentInsurance = annualInsurance;

      for (let year = 1; year <= 5; year++) {
        currentTax *= 1.02;
        currentInsurance *= 1.03;

        projectedIncreases.push({
          year,
          projectedTax: currentTax,
          projectedInsurance: currentInsurance,
          projectedMonthlyEscrow: (currentTax + currentInsurance + floodInsurance) / 12,
        });
      }

      return {
        annualTax,
        monthlyTax,
        annualInsurance,
        monthlyInsurance,
        floodInsurance,
        monthlyEscrow,
        totalMonthlyPayment: monthlyEscrow,
        projectedIncreases,
      };
    },
  });
}
