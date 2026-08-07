import React from "react";
import { Box, Text } from "ink";

function ProgressBar({ percent = 0, width = 20 }) {
    const filled = Math.round((percent / 100) * width);
    const empty = width - filled;
    return (
        <Text>
            [
            <Text color="green">{"#".repeat(filled)}</Text>
            {"-".repeat(empty)}
            ] {percent}%
        </Text>
    );
}

export default function Dashboard({ tasks = [] }) {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
    const next = tasks.filter(t => !t.completed).slice(0, 5);

    return (
        <Box flexDirection="column" paddingLeft={1}>
            <Box justifyContent="space-between">
                <Text bold color="cyan">DASHBOARD</Text>
                <Text>{new Date().toLocaleString()}</Text>
            </Box>

            <Box marginTop={1}>
                <Box flexDirection="column" width={40}>
                    <Text bold>Today Summary</Text>
                    <Text>Completed: {completed} / {total}</Text>
                    <Text>Next actions: {next.length}</Text>
                    <Box marginTop={1}><ProgressBar percent={percent} /></Box>
                </Box>

                <Box flexDirection="column" marginLeft={3} width={40}>
                    <Text bold>Next Actions</Text>
                    {next.length === 0 ? (
                        <Text color="gray">No upcoming actions</Text>
                    ) : (
                        next.map((t, i) => (
                            <Text key={t.id}>{i + 1}. {t.title}</Text>
                        ))
                    )}
                </Box>
            </Box>

            <Box marginTop={1}>
                <Box flexDirection="column" width={40}>
                    <Text bold>Mini Calendar</Text>
                    <Text color="gray">[calendar placeholder]</Text>
                </Box>

                <Box flexDirection="column" marginLeft={3} width={40}>
                    <Text bold>Activity</Text>
                    <Text color="gray">No recent activity</Text>
                </Box>
            </Box>
        </Box>
    );
}
