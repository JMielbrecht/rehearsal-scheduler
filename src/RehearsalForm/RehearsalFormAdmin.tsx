import React, { useState, useEffect } from 'react';
import { zodResolver} from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import { RehearsalFormDates } from './RehearsalFormDates';
import RehearsalFormHours from './RehearsalFormHours';
import { RehearsalFormDays } from './RehearsalFormDays';
import { productionFormSchema } from '@/models/form';
import { Field, FieldError, FieldLabel } from '#components/ui/field';
import { Popover, PopoverContent, PopoverTrigger } from '#components/ui/popover';
import { Button } from '#components/ui/button';
import type { DateRange } from 'react-day-picker';
import { addDays, format } from 'date-fns';
import { Calendar } from '#components/ui/calendar';
import { CalendarIcon } from 'lucide-react';
import { Card } from '#components/ui/card';
import type { ProductionDateRange, ProductionHours } from '@/models/types';

const RehearsalFormAdmin = () => {

    const [productionDates, setProductionDates] = useState<ProductionDateRange | undefined>({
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
        {/* <RehearsalFormHours /> */}
        {/* Rehearsal Days of the week */}
        <RehearsalFormDays />
        </div>
    )
}

export const RehearsalFormAdminBetter = () => {

    const [productionDates, setProductionDates] = useState<ProductionDateRange | undefined>({
        from: new Date(new Date().getFullYear(), 0, 20),
        to: addDays(new Date(new Date().getFullYear(), 0, 20), 20),
    })

    const [productionHours, setProductionHours] = useState<ProductionHours>({
        startTime: '18:00:00',
        endTime: '21:00:00'
    })

    useEffect(() => {
        console.log('PRODUCTION HOURS: ', productionHours)
    }, [productionHours])

    const form = useForm<z.infer<typeof productionFormSchema>>({
        resolver: zodResolver(productionFormSchema),
        defaultValues: {
            productionDates: productionDates,
            productionHours: productionHours,
            daysOfWeek: new Set(),
        }
    })


    const onSubmit = (data: z.infer<typeof productionFormSchema>) => {
        console.log("You submitted: ", data)
    }
    
    return (
        <Card className="w-full sm:max-w-md justify-center items-center">
            <form id="production-form" onSubmit={form.handleSubmit(onSubmit)}>
                <Controller 
                    control={form.control}
                    name="productionDates"
                    render={({ field, fieldState }) => (
                        <>
                            <RehearsalFormDates 
                                productionDates={productionDates as ProductionDateRange} 
                                onChange={setProductionDates} 
                            />
                            {
                                fieldState.invalid && <FieldError errors={[fieldState.error]} />
                            }
                        </>
                        
                    )}
                />
                <Controller 
                    control={form.control}
                    name="productionHours"
                    render={({ field, fieldState }) => (
                        <>
                            <RehearsalFormHours
                                productionHours={productionHours}
                                setProductionHours={setProductionHours}
                            />
                            {
                                fieldState.invalid && <FieldError errors={[fieldState.error]} />
                            }
                        </>
                    )}
                />
                <Field orientation="horizontal">
                <Button type="button" variant="outline" onClick={() => form.reset()}>
                    Reset
                </Button>
                <Button type="submit" form="production-form" onClick={(form.handleSubmit(onSubmit))}>
                    Submit
                </Button>
                </Field>
            </form>
        </Card>
    )
}

export default RehearsalFormAdmin;