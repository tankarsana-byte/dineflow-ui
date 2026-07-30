import type { RestaurantTable } from "@/types";

function buildTables(): RestaurantTable[] {
  const sections = ["Main Hall", "Patio", "Private Dining", "Bar Area"];
  const statuses: RestaurantTable["status"][] = [
    "available",
    "occupied",
    "occupied",
    "reserved",
    "cleaning",
    "occupied",
    "available",
  ];

  return Array.from({ length: 36 }, (_, i) => {
    const status = statuses[i % statuses.length];
    const section = sections[Math.floor(i / 9) % sections.length];
    const base: RestaurantTable = {
      id: `table-${i + 1}`,
      label: `T-${String(i + 1).padStart(2, "0")}`,
      seats: [2, 4, 4, 6][i % 4],
      status,
      section,
    };

    if (status === "occupied") {
      base.occupiedSince = `${12 + (i % 2)}:${(10 + i * 3) % 60 < 10 ? "0" : ""}${(10 + i * 3) % 60} PM`;
      base.server = ["Aman", "Priya", "Karan"][i % 3];
    }
    if (status === "reserved") {
      base.reservedFor = `${1 + (i % 3)}:${(i * 7) % 60 < 10 ? "0" : ""}${(i * 7) % 60} PM`;
    }

    return base;
  });
}

export const tablesData: RestaurantTable[] = buildTables();
