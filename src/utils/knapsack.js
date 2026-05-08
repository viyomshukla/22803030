function solveKnapsack(tasks, maxHours) {
    const n = tasks.length;
    const dp = Array.from({ length: n + 1 }, () => Array(maxHours + 1).fill(0));

    for (let i = 1; i <= n; i++) {
        // Updated to use the names from the image: Duration and Impact
        const { Duration, Impact } = tasks[i - 1]; 
        for (let w = 0; w <= maxHours; w++) {
            if (Duration <= w) {
                dp[i][w] = Math.max(dp[i - 1][w], dp[i - 1][w - Duration] + Impact);
            } else {
                dp[i][w] = dp[i - 1][w];
            }
        }
    }

    let res = dp[n][maxHours];
    let w = maxHours;
    const selectedTasks = [];

    for (let i = n; i > 0 && res > 0; i--) {
        if (res !== dp[i - 1][w]) {
            selectedTasks.push(tasks[i - 1].TaskID);
            res -= tasks[i - 1].Impact;
            w -= tasks[i - 1].Duration;
        }
    }

    return {
        maxImpact: dp[n][maxHours],
        selectedTasks: selectedTasks
    };
}

module.exports = solveKnapsack;