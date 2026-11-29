# Git — commandes utiles (projet Alicia Coach)

Aide-mémoire pour le dépôt **siteWeb_Alicia_Coach** : travail habituel sur **`dev`**, production sur **`main`** (Vercel).

> Sous **PowerShell**, enchaîner avec `;` plutôt qu’avec `&&` (souvent refusé).

---

## Au début d’une session

```powershell
cd C:\Users\dimas\Desktop\PROJETS\LILI\SITE\alicia_coach
git status
git branch
git fetch origin
git pull origin dev
```

Si tu es sur `main` par erreur et tu veux coder :

```powershell
git checkout dev
git pull origin dev
```

---

## Voir l’état des fichiers

| Commande | Rôle |
|----------|------|
| `git status` | Fichiers modifiés / non suivis |
| `git diff` | Changements non indexés |
| `git diff --staged` | Changements déjà `git add` |
| `git log --oneline -10` | 10 derniers commits |

---

## Enregistrer ton travail (commit)

```powershell
git status
git add pages/Paiement.jsx
git add .
git commit -m "feat: paiement uniquement après RDV"
```

**Messages** (exemples) : `feat:`, `fix:`, `docs:`, `style:`, `chore:` + phrase courte au **pourquoi**.

Ne jamais committer : `.env`, mots de passe, clés API.

---

## Envoyer sur GitHub

Branche de travail :

```powershell
git push origin dev
```

Première fois sur une branche :

```powershell
git push -u origin dev
```

---

## Préparer la mise en ligne (merge vers `main`)

Quand `dev` est testée en local :

```powershell
git checkout main
git pull origin main
git merge dev
git push origin main
```

Retour sur `dev` :

```powershell
git checkout dev
```

> **Ne pas** faire `git push --force` sur `main` sans accord explicite.

---

## Récupérer le travail des autres (ou autre machine)

```powershell
git pull origin dev
```

En cas de conflit : ouvrir les fichiers marqués `<<<<<<<`, corriger, puis :

```powershell
git add .
git commit -m "merge: résolution conflits"
```

---

## Annuler / mettre de côté (sans paniquer)

**Annuler les modifs d’un fichier** (non commité) :

```powershell
git restore chemin/vers/fichier.jsx
```

**Retirer un fichier du prochain commit** (garder les modifs) :

```powershell
git restore --staged chemin/vers/fichier.jsx
```

**Remiser tout** pour changer de branche vite :

```powershell
git stash push -m "WIP session"
git stash list
git stash pop
```

---

## Branches (rappel)

```powershell
git branch -a
git checkout dev
git checkout -b feature/nom-court
```

Fusionner une petite branche dans `dev` :

```powershell
git checkout dev
git merge feature/nom-court
git branch -d feature/nom-court
```

---

## Vercel / prod (après push `main`)

1. Vercel rebuild automatique si le projet est lié au repo.
2. Vérifier les **variables d’environnement** dans le dashboard Vercel (Production).
3. Tester le site en prod (RDV, contact, témoignages, F5 sur les routes).

---

## Sécurité — à ne pas faire sans réflexion

| Interdit en routine | Pourquoi |
|---------------------|----------|
| `git push --force origin main` | Écrase l’historique prod |
| `git reset --hard` | Perd des modifs non sauvegardées |
| `git config` (changer user/email du repo) | Évité sur ce projet |
| Committer `.env` | Secrets exposés |

---

## Dépôt distant (référence)

GitHub : [siteWeb_Alicia_Coach](https://github.com/Dmytro-16/siteWeb_Alicia_Coach)

Vérifier le remote :

```powershell
git remote -v
```

---

*Fichier aide-mémoire — adapter les chemins si ton dossier Windows change.*