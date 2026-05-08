const {
  getOptimizedSchedule,
} = require('../services/schedulerService');

const optimizeMaintenance = async (req, res) => {
  try {
    const result = await getOptimizedSchedule();

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  optimizeMaintenance,
};