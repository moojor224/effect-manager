const path = require("path");
const WebpackUserscript = require("webpack-userscript");
const dev = process.env.NODE_ENV === "development";

module.exports = {
    mode: dev ? "development" : "production",
    entry: path.resolve(__dirname, "src", "index.ts"),
    module: {
        rules: [
            {
                test: /\.ts$/,
                use: "ts-loader",
                exclude: /node_modules/
            }
        ]
    },
    output: {
        path: path.resolve(__dirname, "dist"),
        filename: "effect-manager.user.js"
    },
    devServer: {
        contentBase: path.join(__dirname, "dist")
    },
    resolve: {
        extensions: [".ts", ".js"]
    },
    plugins: [
        new WebpackUserscript.UserscriptPlugin({
            headers(original) {
                if (dev) {
                    return {
                        ...original,
                        version: `${original.version}-build.[buildNo]`
                    };
                }

                return {
                    ...original,
                    name: "Effects Manager",
                    description: "library to manage effects",
                    grant: [
                        "GM_setValue",
                        "GM_getValue",
                        "GM_registerMenuCommand",
                        "GM_unregisterMenuCommand"
                    ],
                    match: ["*://*/*"],
                    noframes: true
                };
            }
        })
    ]
};
