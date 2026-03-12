import { useCallback, useRef, useState } from "react";
import { isCity, type FlatItem } from "../types/flat";
import type { OnSelectCity } from "../types/city";
import { useClickOutside } from "./useClickOutside";

type Props = {
    flatOptions: FlatItem[];
    onItemSelect: OnSelectCity;
    onClose: () => void;
};

export function useDropdown({
    flatOptions,
    onItemSelect: onSelect,
    onClose,
}: Props) {
    const [activeIndex, setActiveIndex] = useState(-1);
    const ref = useRef<HTMLDivElement>(null);

    useClickOutside(ref, onClose);

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "ArrowDown") {
            setActiveIndex((index) => {
                if (index === -1) {
                    const first = flatOptions.findIndex((v) => isCity(v));
                    return first !== -1 ? first : index;
                }

                if (index + 1 >= flatOptions.length) {
                    return index;
                }

                if (!isCity(flatOptions[index + 1])) {
                    if (index + 2 < flatOptions.length) {
                        return index + 2;
                    } else {
                        return index;
                    }
                }

                return index + 1;
            });
        } else if (e.key === "ArrowUp") {
            setActiveIndex((index) => {
                if (index - 1 < 0) {
                    return index;
                }

                if (!isCity(flatOptions[index - 1])) {
                    if (index - 2 < 0) {
                        return index;
                    } else {
                        return index - 2;
                    }
                }

                return index - 1;
            });
        } else if (e.key === "Enter") {
            if (isCity(flatOptions[activeIndex])) {
                onSelect(flatOptions[activeIndex]);
            }
            onClose();
        } else if (e.key === "Escape" || e.key === "Tab") {
            onClose();
        }
    };

    const resetIndex = useCallback(() => {
        setActiveIndex(-1);
    }, []);

    return { ref, activeIndex, setActiveIndex, resetIndex, handleKeyDown };
}
