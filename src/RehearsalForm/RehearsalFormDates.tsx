import * as React from "react"
import { addDays, format } from "date-fns"
import { CalendarIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Field, FieldLabel } from "@/components/ui/field"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import type { ProductionDateRange } from "@/models/types"
import type { DateRange } from "react-day-picker"

interface RehearsalFormDatesProps {
    productionDates: ProductionDateRange | undefined;
    onChange: (productionDates: ProductionDateRange | undefined) => void;
}

export const RehearsalFormDates: React.FC<RehearsalFormDatesProps> = ({ productionDates, onChange }) => {

    const selectProductionDates = (newDateRange: DateRange) => {
        onChange?.(newDateRange as ProductionDateRange);
    }

    return (
        <Field className="mx-auto w-60">
            <FieldLabel htmlFor="productionDates-picker-range">Pick Rehearsal Dates</FieldLabel>
            <Popover>
                <PopoverTrigger render={<Button variant="outline" id="productionDates-picker-range" className="justify-start px-2.5 font-normal"><CalendarIcon data-icon="inline-start" />{productionDates?.from ? (
                    productionDates.to ? (
                    <>
                        {format(productionDates.from, "LLL dd, y")} -{" "}
                        {format(productionDates.to, "LLL dd, y")}
                    </>
                    ) : (
                    format(productionDates.from, "LLL dd, y")
                    )
                ) : (
                    <span>Pick a date</span>
                )}</Button>} />
                <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                    mode="range"
                    required
                    defaultMonth={productionDates?.from}
                    selected={productionDates}
                    onSelect={selectProductionDates}
                    numberOfMonths={2}
                />
                </PopoverContent>
            </Popover>
        </Field>
    )
}
