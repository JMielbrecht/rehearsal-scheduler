import * as z from "zod";
import { type DateRange } from "react-day-picker"
import type { ProductionDateRange } from "./types";

const DayOfWeek = z.enum([
  "Su", "M", "Tu", "W", "Th", "F", "Sa"
])
  
type DayOfWeek = z.infer<typeof DayOfWeek>;

export const productionFormSchema = z.object({
    productionDates: z.object({
      from: z.date(),
      to: z.date(),
    }),
    productionHours: z.object({
      startTime: z.iso.time(),
      endTime: z.iso.time()
    }),
    daysOfWeek: z.set(DayOfWeek)
})
