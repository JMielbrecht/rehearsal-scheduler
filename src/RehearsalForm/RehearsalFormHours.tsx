'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface IRehearsalHours {
    productionHours: {
        startTime: string;
        endTime: string;
    };
    setProductionHours: (newTimeRange: {startTime: string; endTime: string; }) => void;
}

const RehearsalFormHours: React.FC<IRehearsalHours> = ({productionHours, setProductionHours}) => {

    return (
    <div className='flex flex-col gap-6'>
        <div className='flex gap-4'>
        <div className='flex flex-col gap-2'>
            <Label htmlFor='time-from' className='px-1'>
            From
            </Label>
            <Input
            type='time'
            id='time-from'
            step='1'
            defaultValue={productionHours.startTime}
            onChange={(evt) => {
                const newHours = {
                    startTime: evt.target.value,
                    endTime: productionHours.endTime
                }
                setProductionHours(newHours);
            }}
            className='bg-background appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none'
            />
        </div>
        <div className='flex flex-col gap-2'>
            <Label htmlFor='time-to' className='px-1'>
            To
            </Label>
            <Input
            type='time'
            id='time-to'
            step='1'
            defaultValue={productionHours.endTime}
            onChange={(evt) => {
                const newHours = {
                    startTime: productionHours.startTime,
                    endTime: evt.target.value
                }
                setProductionHours(newHours);
            }}
            className='bg-background appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none'
            />
        </div>
        </div>
    </div>
    )
}

export default RehearsalFormHours
