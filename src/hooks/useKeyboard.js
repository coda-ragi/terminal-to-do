import { useInput } from "ink";

export default function useKeyboard(
    focus,
    setFocus,
    menuIndex,
    setMenuIndex,
    taskIndex,
    setTaskIndex,
    menuLength = 0,
    taskLength = 0,
    setView,
    menus = []
) {
    useInput((input, key) => {
        if (key.tab || input === "\t") {
            setFocus(prev => (prev === "menu" ? "tasks" : "menu"));
            return;
        }

        if (key.upArrow) {
            if (focus === "menu") {
                setMenuIndex(i => Math.max(0, i - 1));
            } else {
                setTaskIndex(i => Math.max(0, i - 1));
            }
        }

        if (key.downArrow) {
            if (focus === "menu") {
                setMenuIndex(i => Math.min(menuLength - 1, i + 1));
            } else {
                setTaskIndex(i => Math.min(taskLength - 1, i + 1));
            }
        }

        if (key.return) {
            if (focus === "menu" && typeof setView === "function") {
                const name = menus[menuIndex];
                if (name) setView(name);
            }
        }
    });
}