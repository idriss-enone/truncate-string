# Truncate String — JavaScript String Manipulation

Ce projet est un exercice pratique visant à apprendre comment **tronquer une chaîne de caractères** en JavaScript selon une longueur donnée.
Il permet de comprendre l’utilisation de la méthode slice() ainsi que la construction d’une fonction qui renvoie un résultat différent selon une condition.


---

## Description du projet

Le but est d’implémenter une fonction appelée `truncateString()`.
Cette fonction accepte deux arguments :
- **string** — la chaîne de caractères d’origine
- **number** — le nombre maximum de caractères à conserver

La fonction doit :
- **tronquer** la chaîne si sa longueur est **supérieure** au nombre donné ;
- ajouter "`...`" à la fin du texte tronqué ;
- **retourner la chaîne originale** si elle est plus courte ou égale à la limite.

Ce lab vous apprend à manipuler les chaînes, à utiliser les conditions et à écrire une fonction claire et efficace.

---

## Objectifs du projet

- Créer une fonction nommée **truncateString()**.
- Vérifier la longueur d’une chaîne via **.length**.
- Utiliser `slice()` pour extraire une partie de la chaîne.
- Ajouter automatiquement "`...`" à la fin si la chaîne est tronquée.
- Retourner la chaîne d’origine lorsqu’elle est déjà assez courte.



---

## Aperçu du résultat

Voici un aperçu du résultat visible dans la console :
![Aperçu du projet](demo.PNG)


---

## Compétences acquises
  
- Manipuler les chaînes de caractères en JavaScript.
- Contrôler le flux du programme avec `if / else`.
- Utiliser `slice()` efficacement.
- Gérer des cas multiples et retourner des résultats adaptés.
- Tester un programme avec différents cas d’usage.

---

## Technologies utilisées

| Technologie | Description |
|--------------|-------------|
| **JavaScript (ES6+)** | Langage utilisé pour le script |
| **Node.js** | Environnement d’exécution |
| **VS Code** | Éditeur de code utilisé |

---

##  Lancer le projet

1. **Cloner le dépôt GitHub :**
   ```bash
   git clone https://github.com/idriss-enone/truncate-string.git 

2. **Ouvrir le projet :**

  - Ouvrir le dossier dans **VS Code**.
  - Ouvrir le fichier `script.js`.

3. **Exécuter le code :**
    - Via la console du navigateur dans une page HTML liée au script ;
    - Ou via Node.js :
      ```bash
      node script.js
