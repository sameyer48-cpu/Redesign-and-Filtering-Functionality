import { describe, test, expect } from "@jest/globals";
import { buildFilterQuery } from "./filterPreferencesService.js";

describe("buildFilterQuery", () => {
  test("no filters gives an empty query", () => {
    expect(buildFilterQuery(undefined)).toEqual({});
    expect(buildFilterQuery([])).toEqual({});
  });

  test("one filter gives one condition", () => {
    expect(buildFilterQuery(["diesel"])).toEqual({
      $or: [{ hasZDiesel: true }],
    });
  });

  test("several filters are combined with $or", () => {
    expect(buildFilterQuery(["evCharging", "carWash"])).toEqual({
      $or: [{ hasEvCharging: true }, { hasZ2oCarwash: true }],
    });
  });

  test("unknown filters are ignored instead of producing an empty $or", () => {
    expect(buildFilterQuery(["foo"])).toEqual({});
  });
});
