import { useCallback, useMemo, useRef, useState } from "react";
import { cn, formatCity } from "../lib/utils";

import SearchIcon from "../assets/images/icon-search.svg?react";

import Button from "./Button";
import type { City } from "../types/city";
import type { SuggestionGroup } from "../types/suggestion";

import { useDropdown } from "../hooks/useDropdown";
import { isCity, type FlatItem } from "../types/flat";
import SearchDropdown from "./SearchDropdown";

interface Props {
    className?: string;
    suggestions: SuggestionGroup[];
    isNotFound: boolean;
    isInProgress: boolean;
    isSearchError: boolean;
    initialDisplayValue?: string;
    initialQuery?: string;
    onSearch: (cityName: string) => void;
    onSelect: (city: City) => void;
    onConfirm: () => void;
}

const Search = ({
    className,
    suggestions,
    isNotFound,
    isInProgress,
    isSearchError,
    initialDisplayValue = "",
    initialQuery = "",
    onSearch,
    onSelect,
    onConfirm,
}: Props) => {
    const query = useRef(initialQuery);
    const isSelectCity = useRef(initialDisplayValue !== "");
    const [displayValue, setDisplayValue] = useState(initialDisplayValue);

    const [isOpen, setIsOpen] = useState(false);

    const flatOptions: FlatItem[] = useMemo(() => {
        return suggestions
            .filter((group) => group.items.length > 0)
            .flatMap((group) => [group.groupLabel, ...group.items]);
    }, [suggestions]);

    const handleSelect = useCallback(
        (city: City) => {
            isSelectCity.current = true;
            query.current = city.name;
            setDisplayValue(formatCity(city));
            setIsOpen(false);
            onSelect(city);
        },
        [onSelect],
    );

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
        if (isSelectCity.current) {
            isSelectCity.current = false;
            setDisplayValue(query.current);
        }
        const len = e.target.value.length;
        e.target.setSelectionRange(len, len);
        setIsOpen(true);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (isSelectCity.current) {
            isSelectCity.current = false;
            setDisplayValue(query.current);
        } else {
            query.current = e.target.value;
            setDisplayValue(e.target.value);
        }
        onSearch(query.current);
        if (query.current) {
            resetIndex();
        }
    };

    const onClose = useCallback(() => setIsOpen(false), []);

    const { ref, activeIndex, setActiveIndex, resetIndex, handleKeyDown } =
        useDropdown({
            flatOptions,
            onItemSelect: handleSelect,
            onClose,
        });

    return (
        <div
            className={cn(
                "flex flex-col justify-center gap-x-4 gap-y-3 md:flex-row",
                className,
            )}
        >
            <div
                ref={ref}
                className="relative flex-1 xl:max-w-131.5"
                onKeyDown={(e) => {
                    if (e.key === "Enter" && isNotFound) {
                        onConfirm();
                    }
                    handleKeyDown(e);
                }}
            >
                <label className="flex h-14 items-center gap-4 rounded-xl bg-neutral-800 px-6 py-4 text-xl text-neutral-0 focus-within:bg-neutral-700 hover:cursor-pointer hover:bg-neutral-700 active:bg-neutral-700 has-focus-visible:outline-2 has-focus-visible:outline-offset-3">
                    <SearchIcon className="h-5 w-5 shrink-0 text-neutral-200" />

                    <input
                        type="search"
                        placeholder="Search for a place..."
                        className="w-full border-none bg-transparent placeholder-neutral-200 outline-none"
                        value={displayValue}
                        onChange={handleChange}
                        onFocus={handleFocus}
                        role="combobox"
                        aria-expanded={isOpen}
                        aria-controls="search-listbox"
                        aria-activedescendant={
                            activeIndex >= 0 && isCity(flatOptions[activeIndex])
                                ? `search-option-${flatOptions[activeIndex].id}`
                                : undefined
                        }
                        aria-autocomplete="list"
                    />
                </label>

                {isOpen &&
                    (flatOptions.length > 0 || isNotFound || isSearchError) && (
                        <SearchDropdown
                            flatOptions={flatOptions}
                            activeIndex={activeIndex}
                            isNotFound={isNotFound}
                            isInProgress={isInProgress}
                            isSearchError={isSearchError}
                            onSelect={(item, index) => {
                                setActiveIndex(index);
                                handleSelect(item);
                            }}
                        />
                    )}
            </div>
            <Button
                variant="primary"
                size="lg"
                className="md:min-w-28.5 md:shrink-0"
                onClick={() => {
                    if (isNotFound) {
                        onConfirm();
                    } else if (
                        !isSearchError &&
                        isCity(flatOptions[activeIndex])
                    ) {
                        handleSelect(flatOptions[activeIndex]);
                    }
                    setIsOpen(false);
                }}
            >
                Search
            </Button>
        </div>
    );
};

export default Search;
