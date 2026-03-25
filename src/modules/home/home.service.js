const getWelcomeData = () => {
    return {
        title: "Docker Tutorial API",
        message: "Welcome to Docker journey! This data came from service layer!",
        version: "1.0.0"
    }
}

module.exports = {
    getWelcomeData,
}