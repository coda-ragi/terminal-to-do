import React from "react";
import { Box } from "ink";
import TodoList from "./TodoList.js";
import Dashboard from "./Dashboard.js";

export default function MainPanel({ tasks, selectedIndex, currentView }) {
    return (
        <Box
            borderStyle="single"
            flexGrow={1}
            paddingX={1}
            flexDirection="column"
        >
            {currentView === "Dashboard" ? (
                <Dashboard tasks={tasks} />
            ) : (
                <TodoList
                    tasks={tasks}
                    selectedIndex={selectedIndex}
                />
            )}
        </Box>
    );
}