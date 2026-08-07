import React from "react";
import { Box, Text } from "ink";

const ITEMS = [
    "🏠 Dashboard",
    "📝 Tasks",
    "📅 Calendar",
    "📖 Notes",
    "⚙  Settings",
];

export default function Sidebar({ menuIndex = 0, isFocused = false }) {
    return (
        <Box
            flexDirection="column"
            borderStyle="single"
            width={20}
            paddingX={1}
        >
            <Text bold color="cyan">
                MENU
            </Text>

            {ITEMS.map((label, i) => (
                <Text key={label} inverse={isFocused && i === menuIndex} color={i === menuIndex ? "green" : undefined}>
                    {label}
                </Text>
            ))}
        </Box>
    );
}