import { BeforeStep, AfterStep } from "@cucumber/cucumber";

BeforeStep(function (step) {
    console.log(`→ Step: ${step.pickleStep.text}`);
});

AfterStep(function () {
    //console.log(`✔ Step completed`);
});