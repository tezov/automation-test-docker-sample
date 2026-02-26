import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect, $ } from '@wdio/globals';

Given("l'utilisateur est sur la page welcome", async function () {
    const welcomeText = await $('android=new UiSelector().text("Welcome to Firefox")');
    await expect(welcomeText).toBeDisplayed();        
});

When("l'utilisateur clique sur le bouton next", async function () {
    const nextButton = await $('android=new UiSelector().className("android.widget.Button")');
    await nextButton.click();
});

Then("un dialog affiche le message {string}", async function (message: string) {
    const dialogText = await $(`android=new UiSelector().text("${message}")`);
    await expect(dialogText).toBeDisplayed();
    const cancelButton = await $('android=new UiSelector().resourceId("android:id/button2")');
    await cancelButton.click();    
});