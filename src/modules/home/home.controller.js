const homeService = require('./home.service');

const getWelcome = (req, res, next) => {
    try {
        const data = homeService.getWelcomeData();
        res.render('home', { data });
    } catch (err) {
        next(err);
    }
}

module.exports = {
    getWelcome,
};