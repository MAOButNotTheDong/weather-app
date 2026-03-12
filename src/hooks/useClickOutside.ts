import { useEffect, useRef, type RefObject } from "react";

export function useClickOutside(
    ref: RefObject<HTMLElement | null>,
    onClickOutside: () => void,
) {
    const callbackRef = useRef(onClickOutside);

    useEffect(() => {
        callbackRef.current = onClickOutside;
    }, [onClickOutside]);

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (!ref.current?.contains(e.target as Node)) {
                callbackRef.current();
            }
        };

        document.addEventListener("mousedown", handler);
        return () => {
            document.removeEventListener("mousedown", handler);
        };
    }, [ref]);
}
