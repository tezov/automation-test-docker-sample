from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.chrome.service import Service

def before_scenario(context, scenario):
    options = Options()
    options.set_capability("browserName", "chrome")
    options.set_capability("platformName", "linux")
    context.driver = webdriver.Remote(
        command_executor="http://localhost:4444",
        options = options
    )
    
    # options = webdriver.ChromeOptions()
    # context.driver = webdriver.Chrome(
    #     service = Service("/usr/bin/chromedriver"),
    #     options = options
    # )

    context.driver.maximize_window()
    context.driver.implicitly_wait(1)

    print(f"Démarrage du scénario: {scenario.name}")

def after_scenario(context, scenario):
    if hasattr(context, "driver"):
        context.driver.quit()

    print(f"Fin du scénario: {scenario.name}")

