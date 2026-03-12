import { useRef, useState } from "react";

import Logo from "../assets/images/logo.svg?react";
import SettingsIcon from "../assets/images/icon-units.svg?react";
import DropDownIcon from "../assets/images/icon-dropdown.svg?react";
import Button from "../components/Button";
import { useWeatherContext } from "../hooks/useWeatherContext";
import UnitsDropdown from "../components/UnitsDropdown";
import { useClickOutside } from "../hooks/useClickOutside";

const Header = () => {
    const { unitSystem, toggleUnitSystem } = useWeatherContext();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useClickOutside(dropdownRef, () => setIsOpen(false));

    return (
        <header className="flex h-8 items-center justify-between">
            <div className="flex items-center gap-2 md:gap-2.5">
                <Logo className="size-7 text-orange-500 md:size-10" />
                <p className="font-display text-base font-bold text-neutral-0 md:text-[22px]/6">
                    Weather Now
                </p>
            </div>

            <div
                className="relative"
                onKeyDown={(e) => {
                    if (e.key === "Escape") setIsOpen(false);
                }}
            >
                <Button
                    size="sm"
                    variant="secondary"
                    className="md:h-10.5 md:gap-2.5 md:rounded-lg md:px-4 md:py-3 md:text-base"
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                    aria-controls="units-menu"
                    onClick={() => setIsOpen((value) => !value)}
                >
                    <SettingsIcon className="h-3.5 w-3.5 shrink-0 md:h-4 md:w-4" />
                    <span>Units</span>
                    <DropDownIcon className="h-2.25 w-3.5 shrink-0 md:h-3 md:w-4.5" />
                </Button>

                {isOpen && (
                    <UnitsDropdown
                        unitSystem={unitSystem}
                        onSwitch={toggleUnitSystem}
                        ref={dropdownRef}
                    />
                )}
            </div>
        </header>
    );
};
export default Header;
