Feature: Authentification utilisateur

Scenario: Authentification réussie avec des identifiants valides
    Given l'utilisateur est sur la page welcome
    When l'utilisateur clique sur le bouton next
    Then un dialog affiche le message 'Set Firefox as your default browser app?'