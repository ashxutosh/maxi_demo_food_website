"use client"

import {usePathname} from "next/navigation";

export default function MealDetailsPage({ params }: { params: { slugs: string } }) {
    const path=usePathname();
    const newpath=path?.split("/meals/")[1];
    const { slugs } = params;
    return (
        <div>
            <h1 className="text-4xl font-bold text-center mt-10">Meal Details for: {newpath}{slugs}</h1>
        </div>
    )
}