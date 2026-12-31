import * as z from "zod";
import { type DateRange } from "react-day-picker"
import type { ProductionDateRange } from "./types";

const DayOfWeek = z.enum([
  "Su", "M", "Tu", "W", "Th", "F", "Sa"
])
  
type DayOfWeek = z.infer<typeof DayOfWeek>;

export const productionFormSchema = z.object({
    productionDates: {
      from: z.date(),
      to: z.date(),
    },
    startTime: z.iso.time(),
    endTime: z.iso.time(),
    daysOfWeek: z.set(DayOfWeek)
})

export const dateSchema = z.preprocess((arg) => {
  if (typeof arg == "string" || arg instanceof Date) return new Date(arg);
}, z.date());
