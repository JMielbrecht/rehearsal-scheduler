import * as z from "zod";

export const productionFormSchema = z.object({
    startDate: z.date(),
    endDate: z.date(),
    startTime: z.iso.time(),
    endTime: z.iso.time(),
    daysOfWeek: z.union([z.literal('Su'), z.literal('M'), z.literal('Tu'), z.literal('W'), z.literal('Th'), z.literal('F'), z.literal('S')])
})

export const dateSchema = z.preprocess((arg) => {
  if (typeof arg == "string" || arg instanceof Date) return new Date(arg);
}, z.date());
