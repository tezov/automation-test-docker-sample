from behave import given, when, then

@given("l'utilisateur est sur la page de connexion du site Guru")
def step_impl(context):
    context.driver.get("https://demo.guru99.com/test/login.html")

@when("l'utilisateur entre un nom d'utilisateur valide '{username}'")
def step_impl(context, username):
    context.driver.find_element("id", "email").send_keys(username)

@when("un mot de passe valide '{password}'")
def step_impl(context, password):
    context.driver.find_element("id", "passwd").send_keys(password)

@when("clique sur le bouton Sign in")
def step_impl(context):
    context.driver.find_element("id", "SubmitLogin").click()

@then("un message de bienvenue '{message}' est affiché")
def step_impl(context, message):
    result_message = context.driver.find_element("xpath", "/html/body/div[2]/div/div/h3").text
    assert result_message == message