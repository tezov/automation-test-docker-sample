module.exports = {
    default: {
        require: [
            "dist/support/**/*.js",
            "dist/steps/**/*.js"
        ],
        paths: ["features/**/*.feature"],
        format: ['html:cucumber-report.html'],
        formatOptions: {
            colorsEnabled: true
        }
    }
};