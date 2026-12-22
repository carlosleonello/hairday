const path = require("path")

module.exports = {
    entry: {
        index: "./index.html",
    },

    output: {
        filename: "[id].js",
        htmlFilename: "index.html",
        path: path.resolve(__dirname, "dist"),
    },

    mode: "development",

    experiments: {
        html: true,
        css: true,
    },

    devServer: {
        port: 3000,
        open: true,
        host: "localhost",
    },

    module: {
        rules: [
            {
                test: /\.js$/i,
                exclude: /node_modules/,
                use: {
                    loader: "babel-loader",
                    options: {
                        targets: "defaults",
                        presets: ["@babel/preset-env"],
                    },
                },
            },
        ],
    },
}