Feature: Authentification utilisateur
    Afin de sécuriser l'acces à l'application
    En tant qu'utilisateur enregistré
    Je veux pouvoir me connecter avec des identifiants valides

    Scenario: Authentification réussie avec des identifiants valides
        Given l'utilisateur est sur la page de connexion du site Guru
        When l'utilisateur entre un nom d'utilisateur valide 'test'
        And un mot de passe valide 'test'
        And clique sur le bouton Sign in
        Then un message de bienvenue 'Successfully Logged in...' est affiché