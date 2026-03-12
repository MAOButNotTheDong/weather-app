import { cn } from "../lib/utils";
import type { UnitSystem } from "../types/weather";
import CheckMarkIcon from "../assets/images/icon-checkmark.svg?react";
import { Fragment } from "react/jsx-runtime";

interface Props {
    onSwitch: () => void;
    unitSystem: UnitSystem;
    ref: React.Ref<HTMLDivElement>;
}

const showingUnits = [
    {
        label: "Temperature",
        imperial: "Fahrenheit (°F)",
        metric: "Celsius (°C)",
    },
    { label: "Wind Speed", imperial: "mph", metric: "km/h" },
    {
        label: "Precipitation",
        imperial: "Inches (in)",
        metric: "Millimeters (mm)",
    },
];

const UnitsDropdown = ({ unitSystem, onSwitch, ref }: Props) => {
    return (
        <div
            ref={ref}
            id="units-menu"
            role="menu"
            aria-label="Unit settings"
            tabIndex={-1}
            className="absolute top-full right-0 z-1000 mt-2.5 flex w-53.5 flex-col gap-1 rounded-xl border border-neutral-600 bg-neutral-800 px-2 py-1.5 focus:outline-none"
        >
            <button
                role="menuitem"
                className="h-9.75 rounded-lg px-2 text-left text-base focus-within:bg-neutral-700 hover:bg-neutral-700 focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-neutral-0 active:bg-neutral-700"
                onClick={onSwitch}
            >
                Switch to {unitSystem === "imperial" ? "Metric" : "Imperial"}
            </button>
            {showingUnits.map((unit, index) => {
                const isLast = index === showingUnits.length - 1;
                return (
                    <Fragment key={index}>
                        <div className="text-base">
                            <p className="px-2 pt-1.5 text-left text-sm text-neutral-300">
                                {unit.label}
                            </p>
                            <p
                                className={cn(
                                    "mt-2 flex h-9.75 items-center justify-between gap-2.5 overflow-hidden px-2",
                                    unitSystem === "metric" &&
                                        "rounded-lg bg-neutral-700",
                                )}
                            >
                                {unit.metric}
                                {unitSystem === "metric" && (
                                    <CheckMarkIcon className="h-4.25 w-3.5 shrink-0" />
                                )}
                            </p>
                            <p
                                className={cn(
                                    "mt-1 flex h-9.75 items-center justify-between gap-2.5 overflow-hidden px-2",
                                    unitSystem === "imperial" &&
                                        "rounded-lg bg-neutral-700",
                                )}
                            >
                                {unit.imperial}
                                {unitSystem === "imperial" && (
                                    <CheckMarkIcon className="h-4.25 w-3.5 shrink-0" />
                                )}
                            </p>
                        </div>
                        {!isLast && (
                            <span className="h-px bg-neutral-600"></span>
                        )}
                    </Fragment>
                );
            })}
        </div>
    );
};

export default UnitsDropdown;
