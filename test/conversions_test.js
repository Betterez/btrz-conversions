const test = require("node:test");
const assert = require("node:assert/strict");

const Conversions = require("../index.js").Conversions;

test("Weight", async (t) => {
  await t.test("conversion cases", async (t) => {
    const displayUnits = {
      weight: "kg",
      dimensions: "cm"
    };
    await t.test("should return 0 in the correct display unit if invalid element", () => {
      assert.deepStrictEqual(Conversions.convertWeight(null, { weight: "lb" }), { value: 0, unit: "lb" });
    });

    await t.test("should return 0 in the default display unit (kg) if no displayUnit is given", () => {
      assert.deepStrictEqual(Conversions.convertWeight(), { value: 0, unit: "kg" });
    });

    await t.test("should convert gr to kg", () => {
      const metric = {
        unit: "gr", value: 1250
      };
      assert.deepStrictEqual(Conversions.convertWeight(metric, displayUnits), { value: 1.25, unit: "kg" });
    });

    await t.test("should convert gr to lb", () => {
      const metric = {
        unit: "gr", value: 1250
      };
      assert.deepStrictEqual(Conversions.convertWeight(metric, { weight: "lb" }), { value: 2.76, unit: "lb" });
    });

    await t.test("should convert kg to gr", () => {
      const metric = {
        unit: "kg", value: 12.5
      };
      assert.deepStrictEqual(Conversions.convertWeight(metric, { weight: "gr" }), { value: 12500, unit: "gr" });
    });

    await t.test("should convert kg to lb", () => {
      const metric = {
        unit: "kg", value: 12.5
      };
      assert.deepStrictEqual(Conversions.convertWeight(metric, { weight: "lb" }), { value: 27.56, unit: "lb" });
    });

    await t.test("should convert lb to gr", () => {
      const metric = {
        unit: "lb", value: 6.5
      };
      assert.deepStrictEqual(Conversions.convertWeight(metric, { weight: "gr" }), { value: 2948.35, unit: "gr" });
    });

    await t.test("should convert lb to kg", () => {
      const metric = {
        unit: "lb", value: 6.5
      };
      assert.deepStrictEqual(Conversions.convertWeight(metric, { weight: "kg" }), { value: 2.95, unit: "kg" });
    });

    await t.test("should not convert if both units are the same (lb)", () => {
      const metric = {
        unit: "lb", value: 6.5
      };
      assert.deepStrictEqual(Conversions.convertWeight(metric, { weight: "lb" }), { value: 6.5, unit: "lb" });
    });

    await t.test("should not convert if both units are the same (kg)", () => {
      const metric = {
        unit: "kg", value: 6.5
      };
      assert.deepStrictEqual(Conversions.convertWeight(metric, { weight: "kg" }), { value: 6.5, unit: "kg" });
    });

    await t.test("should not convert if both units are the same (gr)", () => {
      const metric = {
        unit: "gr", value: 6.5
      };
      assert.deepStrictEqual(Conversions.convertWeight(metric, { weight: "gr" }), { value: 6.5, unit: "gr" });
    });
  });
});

test("Dimensions", async (t) => {
  await t.test("conversion cases", async (t) => {
    const displayUnits = {
      weight: "kg",
      dimensions: "mm"
    };
    await t.test("should return 0 in the correct display unit if invalid element", () => {
      assert.deepStrictEqual(Conversions.convertDimensions(null, { dimensions: "in" }), { value: 0, unit: "in" });
    });

    await t.test("should return 0 in the default display unit (mm) if no displayUnit is given", () => {
      assert.deepStrictEqual(Conversions.convertDimensions(), { value: 0, unit: "mm" });
    });

    await t.test("should convert mm to cm", () => {
      const metric = {
        unit: "mm", value: 125
      };
      assert.deepStrictEqual(Conversions.convertDimensions(metric, { dimensions: "cm" }), { value: 12.5, unit: "cm" });
    });

    await t.test("should convert mm to in", () => {
      const metric = {
        unit: "mm", value: 125
      };
      assert.deepStrictEqual(Conversions.convertDimensions(metric, { dimensions: "in" }), { value: 4.92, unit: "in" });
    });

    await t.test("should convert cm to mm", () => {
      const metric = {
        unit: "cm", value: 22.5
      };
      assert.deepStrictEqual(Conversions.convertDimensions(metric, { dimensions: "mm" }), { value: 225, unit: "mm" });
    });

    await t.test("should convert cm to in", () => {
      const metric = {
        unit: "cm", value: 12.5
      };
      assert.deepStrictEqual(Conversions.convertDimensions(metric, { dimensions: "in" }), { value: 4.92, unit: "in" });
    });

    await t.test("should convert in to mm", () => {
      const metric = {
        unit: "in", value: 6.5
      };
      assert.deepStrictEqual(Conversions.convertDimensions(metric, { dimensions: "mm" }), { value: 165.1, unit: "mm" });
    });

    await t.test("should convert in to cm", () => {
      const metric = {
        unit: "in", value: 6.5
      };
      assert.deepStrictEqual(Conversions.convertDimensions(metric, { dimensions: "cm" }), { value: 16.51, unit: "cm" });
    });

    await t.test("should not convert if both units are the same (cm)", () => {
      const metric = {
        unit: "cm", value: 6.5
      };
      assert.deepStrictEqual(Conversions.convertDimensions(metric, { dimensions: "cm" }), { value: 6.5, unit: "cm" });
    });

    await t.test("should not convert if both units are the same (in)", () => {
      const metric = {
        unit: "in", value: 6.5
      };
      assert.deepStrictEqual(Conversions.convertDimensions(metric, { dimensions: "in" }), { value: 6.5, unit: "in" });
    });

    await t.test("should not convert if both units are the same (mm)", () => {
      const metric = {
        unit: "mm", value: 6.5
      };
      assert.deepStrictEqual(Conversions.convertDimensions(metric, { dimensions: "mm" }), { value: 6.5, unit: "mm" });
    });
  });
});