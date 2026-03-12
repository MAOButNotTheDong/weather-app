import { cn, formatCity } from "../lib/utils";

import type { City } from "../types/city";
import { isCity, type FlatItem } from "../types/flat";
import LoadingIcon from "../assets/images/icon-loading.svg?react";

const scrollToActive = (el: HTMLElement | null) => {
    const ul = el?.parentElement;
    if (!el || !ul) return;
    if (el.offsetTop < ul.scrollTop) {
        ul.scrollTop = el.offsetTop - 4;
    } else if (
        el.offsetTop + el.offsetHeight >
        ul.scrollTop + ul.clientHeight
    ) {
        ul.scrollTop = el.offsetTop + el.offsetHeight - ul.clientHeight + 4;
    }
};

interface DropdownListProps {
    flatOptions: FlatItem[];
    activeIndex: number;
    isNotFound: boolean;
    isInProgress: boolean;
    isSearchError: boolean;
    onSelect: (city: City, index: number) => void;
}

const SearchDropdown = ({
    flatOptions,
    activeIndex,
    isNotFound,
    isInProgress,
    isSearchError,
    onSelect,
}: DropdownListProps) => (
    <ul
        id="search-listbox"
        role="listbox"
        className="absolute top-full right-0 left-0 z-1000 mt-3 scrollbar-none flex max-h-70 flex-col gap-1 overflow-y-auto rounded-xl border-4 border-neutral-800 bg-neutral-800 p-1 outline-1 outline-neutral-700 md:max-h-90"
    >
        {isNotFound && (
            <li
                key="Not Found"
                className="px-2 py-2.5 text-base text-neutral-300"
            >
                No results found
            </li>
        )}
        {isSearchError && (
            <li
                key="Search Error"
                className="px-2 py-2.5 text-base text-neutral-300"
            >
                Connection error. Try again later.
            </li>
        )}
        {!isNotFound && !isSearchError && isInProgress && (
            <li
                key="In Progress"
                className="flex items-center justify-start gap-2 px-2 py-2.5 text-base text-neutral-300"
            >
                <LoadingIcon className="h-4.75 w-4 text-neutral-0" />
                <p>Search in progress</p>
            </li>
        )}
        {flatOptions.map((item, index) => {
            if (isCity(item)) {
                return (
                    <li
                        ref={
                            activeIndex === index
                                ? activeIndex === 1
                                    ? (el) => el?.parentElement?.scrollTo(0, 0)
                                    : scrollToActive
                                : undefined
                        }
                        key={item.id}
                        id={`search-option-${item.id}`}
                        role="option"
                        aria-selected={activeIndex === index}
                        className={cn(
                            "rounded-lg px-2 py-2.5 text-base hover:border-neutral-600 hover:bg-neutral-700",
                            activeIndex === index &&
                                "border-neutral-600 bg-neutral-700",
                        )}
                        onClick={() => onSelect(item, index)}
                    >
                        {formatCity(item)}
                    </li>
                );
            }
            return (
                <li key={item} role="presentation" className="px-2 text-[14px]/6 text-neutral-300">
                    {item}
                </li>
            );
        })}
    </ul>
);

export default SearchDropdown;
