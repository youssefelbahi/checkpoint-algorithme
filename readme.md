# Checkpoint : Algorithme de Description de Phrase

Ce projet contient une application web qui lit une phrase caractère par caractère et calcule ses statistiques.

## Algorithme utilisé (en Pseudo-code)

```text
Algorithme Analyse_Phrase
Variables:
    longueurCompteur : Entier <- 0
    motsCompteur : Entier <- 0
    voyellesCompteur : Entier <- 0
    caractere : Caractère
    phrase : Chaîne de caractères

Début
    Écrire("Entrez une phrase se terminant par un point :")
    Lire(phrase)
    
    Pour i de 0 à longueur(phrase) - 1 Faire
        caractere <- phrase[i]
        longueurCompteur <- longueurCompteur + 1
        
        // Vérification des voyelles
        Si caractere dans ["a", "e", "i", "o", "u", "y", "A", "E", "I", "O", "U", "Y"] Alors
            voyellesCompteur <- voyellesCompteur + 1
        FinSi
        
        // Vérification des mots via les espaces
        Si caractere = " " Et phrase[i+1] != " " Et phrase[i+1] != "." Alorpteur + 1
        FinSi
    FinPour
    
    Si longueurCompteur > 1 Alors
        motsCompteur <- motsCompteur + 1
    FinSi

    Écrire("Longueur de la phrase : ", longueurCompteur)
    Écrire("Nombre de mots : ", motsCompteur)
    Écrire("Nombre de voyelles : ", voyellesCompteur)
Fins
            motsCompteur <- motsCom