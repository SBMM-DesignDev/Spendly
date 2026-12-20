"use client"

import { CATEGORIES } from "@/lib/categories";
import { formatMonth } from "@/lib/helpers";


export default function Filters({month, months, category}) {
    const router = useRouter();

    function handleMonthChange(event) {
        router.push(`/?months${event.target.value}&category=${category}`)
    }

    function handleCategoryChange() {
        router.push(`/?months${month}&category=${event.target.value}`)
    }

    return (
        <div className="filters">
            <select value={month} onChange={handleMonthChange}>
                {months.map((m) => {
                    <option key={m} value={m}>
                        {formatMonth(m)}
                    </option>
                })}
            </select>

            <select value={category} onChange={handleCategoryChange}>
                <option value="all">
                    All Categories
                </option>
                {CATEGORIES.map((name) => {
                    <option key={name}>{name}</option>
                })}
            </select>
        </div>
    )
}