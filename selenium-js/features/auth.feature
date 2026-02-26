Feature: Authentification utilisateur

Scenario: Authentification réussie avec des identifiants valides
    Given l'utilisateur est sur la page de connexion du site Guru
    When l'utilisateur entre un nom d'utilisateur valide 'test'
    And un mot de passe valide 'test'
    And clique sur le bouton Sign in
    Then un message de bienvenue 'Successfully Logged in...' est affiché