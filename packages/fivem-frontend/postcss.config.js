import postcssPresetEnv from 'postcss-preset-env'
import autoprefixer from "autoprefixer";

/** @type {import('postcss-preset-env').Config} */
const config = {
	plugins: [
    autoprefixer({ env: "chrome 103" }),
		postcssPresetEnv({
			features: {},
		}),
	],
}

export default config
