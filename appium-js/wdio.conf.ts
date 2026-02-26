
const defaultConfig: WebdriverIO.Config = {
	runner: 'local',
	injectGlobals: true,
	port: 4723,
	path: '/',
	tsConfigPath: './tsconfig.json',
	specs: ['./src/features/**/*.feature'],
	reporters: ['spec'],
	exclude: [],
	maxInstances: 10,
	logLevel: 'error',
	bail: 0,
	waitforTimeout: 10000,
	connectionRetryTimeout: 120000,
	connectionRetryCount: 3,
	framework: 'cucumber',
	cucumberOpts: {
		require: ['./src/step-definitions/**/*.ts'],
		backtrace: false,
		requireModule: [],
		dryRun: false,
		failFast: true,
		name: [],
		snippets: true,
		source: true,
		strict: true,
		failAmbiguousDefinitions: true,
		tagExpression: '',
		timeout: 60000,
		ignoreUndefinedDefinitions: false,
	},
};

export const config: WebdriverIO.Config = {
	...defaultConfig,
	capabilities: [
		{
			'platformName': 'Android',
			'appium:automationName': 'UiAutomator2',
			'appium:deviceName': 'emulator-5554',
			'appium:app': '/home/server/volume/firefox-147-0-3.apk',
			'appium:appPackage': 'org.mozilla.firefox',
  			'appium:appActivity': 'org.mozilla.gecko.BrowserApp',
			'appium:autoGrantPermissions': true,
			'appium:noReset': false,
		},
	],
};
