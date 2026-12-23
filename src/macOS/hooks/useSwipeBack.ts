import { useEffect } from "react";
import { Draggable } from "gsap/Draggable";

// How far the finger has to travel down, in pixels, before the swipe counts.
const SWIPE_DISTANCE = 60;

// Windows, widgets and folders are dragged by touch, so a swipe that starts on one belongs to it.
const startsOnDraggable = (target: EventTarget | null) => {
    for (let el = target instanceof Element ? target : null; el; el = el.parentElement) {
        if (Draggable.get(el)) return true;
    }
    return false;
};

// Touch screens send no wheel events. Swiping down is their version of scrolling up:
// a one-finger downward swipe over the free desktop area calls `onSwipeBack`.
const useSwipeBack = (onSwipeBack: () => void) => {
    useEffect(() => {
        let start: { x: number; y: number } | null = null;

        const handleStart = (e: TouchEvent) => {
            const [touch] = e.touches;
            start =
                e.touches.length === 1 && !startsOnDraggable(e.target)
                    ? { x: touch.clientX, y: touch.clientY }
                    : null;
        };
        const handleMove = (e: TouchEvent) => {
            if (!start) return;
            const dx = e.touches[0].clientX - start.x;
            const dy = e.touches[0].clientY - start.y;
            if (dy < SWIPE_DISTANCE || dy < Math.abs(dx)) return;
            start = null;
            onSwipeBack();
        };
        const reset = () => {
            start = null;
        };

        window.addEventListener("touchstart", handleStart, { passive: true });
        window.addEventListener("touchmove", handleMove, { passive: true });
        window.addEventListener("touchend", reset);
        window.addEventListener("touchcancel", reset);
        return () => {
            window.removeEventListener("touchstart", handleStart);
            window.removeEventListener("touchmove", handleMove);
            window.removeEventListener("touchend", reset);
            window.removeEventListener("touchcancel", reset);
        };
    }, [onSwipeBack]);
};

export default useSwipeBack;
