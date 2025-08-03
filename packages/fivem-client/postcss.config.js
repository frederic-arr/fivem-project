import postcssPresetEnv from 'postcss-preset-env'

/** @type {import('postcss-preset-env').Config} */
const config = {
	plugins: [
		postcssPresetEnv({
      browsers: "chrome 103",
      autoprefixer: {
        env: "chrome 103"
      },
		}),
	],
}

export default config
