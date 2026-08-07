import React, { useState } from "react";
import { Box } from "ink";

import Header from "./components/Header.js";
import TodoList from "./components/TodoList.js";
import Sidebar from "./components/SideBar.js";
import MainPanel from "./components/MainBar.js";
import StatusBar from "./components/StatusBar.js";
import useKeyboard from "./hooks/useKeyboard.js";


export default function App() {

    const tasks = [
    { id: 1, title: "Learn Ink", completed: false },
    { id: 2, title: "Build Dobedo", completed: true },
    { id: 3, title: "Read Dune", completed: false }
];

    const [selectedIndex, setSelectedIndex] = useState(0);

    const menus = ["Dashboard", "Tasks", "Calendar", "Notes", "Settings"];
    const [menuIndex, setMenuIndex] = useState(0);
    const [focus, setFocus] = useState("tasks"); // 'tasks' or 'menu'
    const [currentView, setCurrentView] = useState("Tasks");

    useKeyboard(
        focus,
        setFocus,
        menuIndex,
        setMenuIndex,
        selectedIndex,
        setSelectedIndex,
        menus.length,
        tasks.length,
        setCurrentView,
        menus
    );

    return (
        <Box flexDirection="column" padding={1}>

    <Header />

    <Box>

        <Sidebar menuIndex={menuIndex} isFocused={focus === "menu"} />

        <MainPanel
            tasks={tasks}
            selectedIndex={selectedIndex}
            isFocused={focus === "tasks"}
            currentView={currentView}
        />

    </Box>

    <StatusBar />

</Box>
    );
}