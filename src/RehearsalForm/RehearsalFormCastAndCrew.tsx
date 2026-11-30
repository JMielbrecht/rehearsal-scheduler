import React, { useState } from 'react';
import { RehearsalFormDates } from './RehearsalFormDates';
import RehearsalFormHours from './RehearsalFormHours';
import { RehearsalFormDays } from './RehearsalFormDays';

const ConflictList = () => {
    const [conflicts, setConflicts] = useState([]);
    // TODO: create field for adding conflicts as cast/crew

    return (
        <>
        <button className="bg-white-50 text-black font-bold">+</button>
        {conflicts.map((conflict: Date) => {
            return (
                <div>{conflict.toDateString()}</div>
            )
        })}
        </>
    )
}

const RehearsalFormCastAndCrew = () => {

    // TODO: fix styling 
    const RehearsalStartDate = <span className="bg-white-50">January 1st 2027</span>;
    const RehearsalEndDate = <span className="bg-white-50">March 14th 2027</span>;

    return (
        <div className="flex flex-col justify-center items-center h-screen space-y-8">
        <p>PUT YOUR CONFLICTS DOWN FROM {RehearsalStartDate} TO {RehearsalEndDate}</p>
        {/* TODO: Field: conflict adder */}
        </div>
    )
}

export default RehearsalFormCastAndCrew;