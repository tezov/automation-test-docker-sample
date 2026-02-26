import { Before, After, setDefaultTimeout } from "@cucumber/cucumber";
import { Builder, ThenableWebDriver } from "selenium-webdriver";
import chrome from "selenium-webdriver/chrome";
import "./logger";

setDefaultTimeout(60 * 1000);

Before(async function () {
    const options = new chrome.Options();
    this.driver = await new Builder()
        .usingServer("http://localhost:4444")
        .forBrowser("chrome")
        .setChromeOptions(options)
        .build();

    await this.driver.manage().window().maximize();
    await this.driver.manage().setTimeouts({ implicit: 1000 });

    console.log("Démarrage du scénario");
});

After(async function () {
    if (this.driver) {
        await this.driver.quit();
    }

    console.log("Fin du scénario");
});