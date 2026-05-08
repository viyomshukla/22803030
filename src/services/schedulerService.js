const axios = require('axios');
const knapsack = require('../utils/knapsack');

const getAuthToken = async () => {
    try {
        const response = await axios.post(`${process.env.BASE_URL}/auth`, {
            email: process.env.EMAIL,
            name: "viyom shukla", // Added this line
            rollNo: process.env.ROLL_NUMBER,
            accessCode: process.env.ACCESS_CODE,
            clientID: process.env.CLIENT_ID,
            clientSecret: process.env.CLIENT_SECRET
        });
        return response.data.access_token;
    } catch (error) {
        console.error("Auth Step Failed:", error.response?.data || error.message);
        throw new Error("Authentication failed with AffordMed server.");
    }
};

const getOptimizedSchedule = async () => {
    try {
        const token = await getAuthToken();
        const config = { headers: { 'Authorization': `Bearer ${token}` } };

        const [depotsRes, vehiclesRes] = await Promise.all([
            axios.get(`${process.env.BASE_URL}/depots`, config),
            axios.get(`${process.env.BASE_URL}/vehicles`, config)
        ]);

        const depots = depotsRes.data.depots;
        const tasks = vehiclesRes.data.vehicles;

        return depots.map(depot => {
            const optimized = knapsack(tasks, depot.MechanicHours);
            return {
                depotId: depot.ID,
                totalImpact: optimized.maxImpact,
                selectedTasks: optimized.selectedTasks
            };
        });
    } catch (error) {
        console.error("Scheduler Error:", error.message);
        throw error;
    }
};

module.exports = { getOptimizedSchedule };