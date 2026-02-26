import { Given, When, Then } from "@cucumber/cucumber";
import { By } from "selenium-webdriver";
import { expect } from "chai";

Given("l'utilisateur est sur la page de connexion du site Guru", async function () {
    await this.driver.get("https://demo.guru99.com/test/login.html");
});

When("l'utilisateur entre un nom d'utilisateur valide {string}", async function (username: string) {
    await this.driver.findElement(By.id("email")).sendKeys(username);
});

When("un mot de passe valide {string}", async function (password: string) {
    await this.driver.findElement(By.id("passwd")).sendKeys(password);
});

When("clique sur le bouton Sign in", async function () {
    await this.driver.findElement(By.id("SubmitLogin")).click();
});

Then("un message de bienvenue {string} est affiché", async function (message: string) {
    const result = await this.driver
        .findElement(By.xpath("/html/body/div[2]/div/div/h3"))
        .getText();

    expect(result).to.equal(message);
});