# Spécifications d'Intégration : Hub des Outils de Diagnostic OPEX LEAN

Ce document contient les instructions techniques et fonctionnelles destinées à **Google AI Studio** pour intégrer les 6 outils de diagnostic existants avec la **page Hub existante**, harmoniser la barre de navigation avec le logo **OPEX LEAN** et assurer une navigation fluide sur l'ensemble du site.

## 1. Objectif du Projet

Connecter la page Hub existante aux 6 fichiers d'outils de diagnostic, intégrer le **logo officiel OPEX LEAN** et harmoniser la barre de navigation globale (`.topbar`) en ajoutant un lien d'accès direct vers le Hub depuis toutes les pages de l'application (incluant la gestion bilingue **PT / FR**).

## 2. Architecture Exacte des Fichiers Fournis

Voici la liste exacte des fichiers du projet (conformes aux liens déjà configurés dans le Hub) :

* **`index.html`** *(anciennement nommé `index_2.html`)* : **Page Hub existante** (point d'entrée central présentant la méthodologie OPEX LEAN et les 6 cartes de diagnostic).

* **Les 6 fichiers d'outils de diagnostic (noms exacts validés) :**

  1. `maturidade-lean.html` *(Maturidade Lean & Operacional — 121 KB)*

  2. `lideranca.html` *(Liderança & Estilo de Gestão — 121 KB)*

  3. `planeamento.html` *(Planeamento Integrado — 119 KB)*

  4. `compras.html` *(Compras & Aprovisionamento — 111 KB)*

  5. `manutencao.html` *(Manutenção TPM & TRS — 127 KB)*

  6. `qualidade.html` *(Qualidade Terreno & CNQ — 121 KB)*

## 3. Intégration de la Page Hub Existante (`index.html`)

* **Conserver la structure du Hub telle quelle :** Ne pas recréer le design ni la structure du Hub. Conserver sa charte graphique (`#1E2229`, `#D75700`, `#F97300`), sa grille de 6 cartes (`.audits-grid`) et son script de traduction dynamique (`setLang('pt' | 'fr')` basé sur les attributs `data-pt` et `data-fr`).

* **Liens des cartes :** Les 6 attributs `href` dans le Hub (`maturidade-lean.html`, `lideranca.html`, `planeamento.html`, `compras.html`, `manutencao.html`, `qualidade.html`) correspondent déjà à 100 % aux noms des fichiers du dossier.

## 4. Mise à jour de la Barre de Navigation (`.topbar`) & Logo OPEX LEAN

La barre de navigation supérieure (`.topbar`) doit être strictement identique et harmonisée sur la page Hub (`index.html`) et sur chacune des 6 pages d'outils :

* **Intégration du Logo OPEX LEAN (Obligatoire sur toutes les pages) :**

  * Vérifier que chaque page d'outil (`compras.html`, `lideranca.html`, `manutencao.html`, `maturidade-lean.html`, `planeamento.html`, `qualidade.html`) affiche à gauche dans sa `.topbar` le **logo OPEX LEAN** identique à celui de `index.html` :

    ```
    <a href="index.html" class="brand">
      <span class="brand-badge">OX</span>
      <span class="brand-text">OPEX LEAN</span>
    </a>
    
    ```

  * Appliquer le style associé (badge carré/arrondi orange `#D75700` avec texte blanc `OX` en gras, suivi de `OPEX LEAN` en majuscules blanches). *(Si un fichier image de logo est fourni ultérieurement, le remplacer proprement à cet emplacement tout en conservant le lien vers `index.html`).*

* **Ajout du lien vers le Hub :**

  * Intégrer un lien de navigation dans `.topbar-inner` (entre le logo `.brand` et le sélecteur de langue `.lang-switch`) pointant vers la page Hub (**`index.html`**).

  * **Support bilingue obligatoire :** Le lien doit respecter le système de traduction existant du site :

    ```
    <a href="index.html" class="nav-link" data-pt="Diagnósticos" data-fr="Outils de diagnostic">Diagnósticos</a>
    
    ```

* **Style & État Actif :**

  * Appliquer un style cohérent avec la `.topbar` sombre (`#1E2229`), texte blanc/gris clair (`#CBD2D9`) passant à l'orange (`#F97300` ou `#D75700`) au survol (`:hover`) et lorsqu'il est actif (`.active`).

  * Marquer ce lien comme `active` lorsque l'utilisateur se trouve sur le Hub ou sur l'une des 6 pages d'audit.

* **Navigation bidirectionnelle :**

  * S'assurer que depuis n'importe lequel des 6 outils (`compras.html`, `lideranca.html`, `manutencao.html`, `maturidade-lean.html`, `planeamento.html`, `qualidade.html`), l'utilisateur puisse revenir immédiatement au Hub en cliquant sur le **logo OPEX LEAN** ou sur le lien **Diagnósticos / Outils de diagnostic** dans la `.topbar`.

## 5. Prompt Prêt à l'Emploi pour Google AI Studio

> **Copiez et collez l'instruction suivante dans Google AI Studio en joignant les 7 fichiers (`index.html`, `compras.html`, `lideranca.html`, `manutencao.html`, `maturidade-lean.html`, `planeamento.html`, `qualidade.html`) :**
>
> *"Agis en tant que développeur Front-End Senior. Je te fournis les 7 fichiers HTML de mon espace diagnostic OPEX LEAN : la page Hub existante (`index.html`) ainsi que les 6 outils de diagnostic (`compras.html`, `lideranca.html`, `manutencao.html`, `maturidade-lean.html`, `planeamento.html`, `qualidade.html`).*
> *Ta mission est d'intégrer l'ensemble en respectant strictement ces consignes :*
> *1. **Utilisation du Hub existant (`index.html`) :** Conserve intégralement la structure, le CSS et le système bilingue (PT/FR via `data-pt` et `data-fr`) de la page Hub `index.html`. Les liens vers les 6 outils sont déjà configurés.*
> *2. **Intégration du Logo OPEX LEAN sur toutes les pages :** Assure-toi que le logo OPEX LEAN (`.brand` avec le badge orange `OX` et le texte `OPEX LEAN` pointant vers `index.html`, tel que présent dans `index.html`) soit bien affiché en haut à gauche dans la barre de navigation de chacune des 6 pages d'outils.*
> *3. **Mise à jour de la barre de navigation (`.topbar`) :** Sur la page Hub (`index.html`) ainsi que sur chacune des 6 pages d'outils, ajoute dans la `.topbar` (entre le logo OPEX LEAN et le sélecteur de langue PT/FR) un lien de navigation pointant vers `index.html` avec les attributs `data-pt="Diagnósticos" data-fr="Outils de diagnostic"`.*
> *4. **Cohérence visuelle et UX :** Harmonise la `.topbar` sur les 7 pages (fond `#1E2229`, bordure `#D75700`, accents `#F97300`), avec un état actif visible sur le lien du Hub et une mise en page parfaitement responsive sur mobile."*