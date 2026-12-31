import React from 'react';
import { zodResolver} from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import { RehearsalFormDates } from './RehearsalFormDates';
import RehearsalFormHours from './RehearsalFormHours';
import { RehearsalFormDays } from './RehearsalFormDays';
import { productionFormSchema } from '@/models/form';
import { Field, FieldLabel } from '#components/ui/field';
import { Popover, PopoverContent, PopoverTrigger } from '#components/ui/popover';
import { Button } from '#components/ui/button';
import type { DateRange } from 'react-day-picker';
import { addDays, format } from 'date-fns';
import { Calendar } from '#components/ui/calendar';
import { CalendarIcon } from 'lucide-react';
import { Card } from '#components/ui/card';
import type { ProductionDateRange } from '@/models/types';

const RehearsalFormAdmin = () => {

    const [productionDates, setProductionDates] = React.useState<ProductionDateRange | undefined>({
        from: new Date(new Date().getFullYear(), 0, 20),
        to: addDays(new Date(new Date().getFullYear(), 0, 20), 20),
    })

    return (
        <div className="flex flex-col justify-center items-center h-screen space-y-8">
        <h1>REHEARSAL CALENDAR FORM HERE</h1>
        {/* Start/End Dates */}
        <h2><strong>When do you want to rehearse?</strong></h2>
        <RehearsalFormDates productionDates={productionDates} onChange={setProductionDates} />
        {/* Rehearsal Times */}
        <h2><strong>What hours do you want to rehearse?</strong></h2>
        <RehearsalFormHours />
        {/* Rehearsal Days of the week */}
        <RehearsalFormDays />
        </div>
    )
}

export const RehearsalFormAdminBetter = () => {

    const form = useForm<z.infer<typeof productionFormSchema>>({
        resolver: zodResolver(productionFormSchema),
        defaultValues: {
            productionDates: {
                from: new Date(new Date().getFullYear(), 0, 20),
                to: addDays(new Date(new Date().getFullYear(), 0, 20), 20),
            },
            startTime: '06:00:00',
            endTime: '09:00:00',
            daysOfWeek: new Set(),
        }
    })

    const [productionDates, setProductionDates] = React.useState<ProductionDateRange | undefined>({
        from: new Date(new Date().getFullYear(), 0, 20),
        to: addDays(new Date(new Date().getFullYear(), 0, 20), 20),
    })

    const onSubmit = (data: z.infer<typeof productionFormSchema>) => {
        console.log("You submitted: ", data)
    }
    
    return (
        <Card className="w-full sm:max-w-md">
            <form id="production-form" onSubmit={form.handleSubmit(onSubmit)}>
                <RehearsalFormDates productionDates={form.formState.defaultValues?.productionDates as ProductionDateRange} onChange={setProductionDates} />
            </form>
        <Field orientation="horizontal">
          <Button type="button" variant="outline" onClick={() => form.reset()}>
            Reset
          </Button>
          <Button type="submit" form="production-form" onClick={(form.handleSubmit(onSubmit))}>
            Submit
          </Button>
        </Field>
        </Card>
    )
}

export default RehearsalFormAdmin;