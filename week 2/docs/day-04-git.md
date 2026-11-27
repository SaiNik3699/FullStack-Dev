# Week 2, Day 4 — Git: init, add, commit, branch, merge

**Week 2 · Thursday**

| | |
|---|---|
| **Learn** | `init`, `add`, `commit`, `branch`, `merge` |
| **Do** | Track all work in Git |
| **Result** | Two weeks of work, in a repository with a real history |

> Every other day this fortnight produced a page. Today produces a **history** — the ability to see what changed, when, and to go back.

---

## 1 · What Git actually stores

Most people assume Git saves the *differences* between versions. It does not.

> **Git stores a complete snapshot of every tracked file at each commit.**

Identical files are stored once and pointed at repeatedly, so this is far cheaper than it sounds. It is also why Git can show you any past state instantly: it does not have to replay a chain of patches, it just reads that snapshot.

A **commit** is a snapshot plus: who made it, when, a message, and a pointer to its parent. Chain those parents together and you have the history.

---

## 2 · The three areas

```
  WORKING TREE           INDEX (staging area)        REPOSITORY
  the files on disk      what the next commit        committed history
                         will contain
        |                        |                        |
        |----- git add --------->|                        |
        |                        |------ git commit ----->|
        |<------------------------ git checkout ----------|
```

Most Git confusion comes from forgetting the **middle** one. Other tools have two areas; Git has three, and the index is the one that surprises people — as section 4 shows.

| Command | Shows |
|---|---|
| `git status` | What is in each area right now |
| `git diff` | Working tree vs **index** |
| `git diff --staged` | Index vs **last commit** |
| `git log` | The commits themselves |

---

## 3 · init

```bash
git init
```

Creates a `.git` folder. Everything Git knows lives in there — delete it and you have ordinary files again, with no history.

One repository per **project**, not per folder. Your whole roadmap is one repo, with both weeks inside it.

---

## 4 · add — and the trap that nearly cost real work

```bash
git add index.html        # one file
git add .                 # everything beneath here
git add -p                # choose hunk by hunk
```

`git add` copies the file **as it is at that moment** into the index.

> **It photographs the file. It does not subscribe to it.**

Edit the file afterwards and the index still holds the old version. Commit, and you commit the old version — silently, with no warning.

### This happened in your repo

The repo had 95 files staged and **zero commits**. Two of them, `week 2/day2/index.html` and `style.css`, had been staged and then worked on again. The first commit captured the stale copies. What it nearly lost:

- the dark-mode block
- the mesh-gradient background
- a contrast fix: `--muted` from `#6b7f92` to `#637688`, because the old value measured 4.03:1 and the WCAG AA minimum for body text is 4.5:1

It showed up because `git status` still listed two modified files **after** the commit, and `git diff` showed 163 insertions — not whitespace, real work.

**The habit:** run `git status` before every commit, and `git diff --staged` to see exactly what you are about to record.

---

## 5 · commit

```bash
git commit -m "Short summary"
git commit                 # opens an editor for a full message
git commit --amend         # rewrite the LAST commit, if not yet pushed
```

### Writing a message

```
Fix three dead links in the week 2 day 3 cards      <- under ~50 chars
                                                     <- blank line
Each card's 'Read more' pointed at href="#cards",   <- what and WHY
but no element had that id — 'cards' was a class
on the div, not an id. All three links went nowhere.
```

Write the summary in the **imperative**: "Fix the links", not "Fixed" or "Fixes". It completes the sentence *"If applied, this commit will…"*.

The body is for **why**, not what. The diff already shows what changed; it cannot tell you what you were thinking.

---

## 6 · .gitignore

```gitignore
.DS_Store          # macOS folder metadata
node_modules/      # reinstallable from package.json
.env               # secrets
!.env.example      # ...but keep the template
*.zip              # downloaded copies of files already here
```

Git checks these **before** staging, so ignored files never reach a commit.

> `.gitignore` only works on files Git is **not already tracking.** Once a file is tracked, adding a pattern changes nothing — you must `git rm --cached <file>` first.

That trips everyone up at least once, usually with `node_modules` or a committed `.env`.

---

## 7 · branch

```bash
git switch -c add-gitattributes     # create and switch to it
git switch main                     # back
git branch                          # list
git branch -d add-gitattributes     # delete once merged
```

A branch is **a movable pointer to a commit** — not a copy of your files. Creating one is instant and costs essentially nothing, which is why Git encourages lots of them.

**Work on a branch, not straight on `main`.** Then `main` always holds something that works, and an experiment that goes wrong is deleted rather than unpicked.

---

## 8 · merge

```bash
git switch main
git merge add-gitattributes
```

### Fast-forward vs a merge commit

If `main` has not moved since the branch started, Git just slides the pointer forward. That is a **fast-forward**, and it leaves no trace that a branch ever existed:

```
before:   A---B---C (main, feature)
after:    A---B---C (main)          <- the branch is invisible in the log
```

`--no-ff` forces a merge commit instead, so the history records the branch:

```
      A---B-------M (main)
           \     /
            C---D (feature)
```

Your repo used `--no-ff`, which is why `git log --graph` shows this:

```
*   Merge branch 'add-gitattributes'
|\
| * Mark generated documents as binary
|/
*   Add weeks 1 and 2 of the full stack roadmap
```

### Conflicts

When both branches changed the same lines, Git stops and marks the file:

```
<<<<<<< HEAD
the version on your current branch
=======
the version from the branch you are merging
>>>>>>> add-gitattributes
```

Edit the file so it reads correctly, **delete all three markers**, then `git add` it and `git commit`. `git merge --abort` backs out entirely.

Conflicts are not an error. They are Git refusing to guess.

---

## 9 · .gitattributes — telling Git what a file *is*

```gitattributes
* text=auto
*.docx binary
*.pptx binary
*.pdf  binary
```

Git assumes text. Without this it will try to diff a Word document line by line, and may "normalise" line endings inside a binary — which corrupts it.

SVG is deliberately left as **text**, because it is XML and diffs usefully.

---

## 10 · Rewriting history

Sometimes a commit message or an author needs changing after the fact.

```bash
git commit --amend                    # the last commit only
git filter-branch --msg-filter ...    # across many commits
```

**Changing a message changes the commit.** A commit's identity is a hash of its content *including* its message, so every SHA downstream changes too — `85bdc26` became `bcb8e2a`. The old commits still exist in `refs/original/` until you delete that backup.

### force-with-lease

Once history is rewritten, a normal push is rejected: the remote has commits yours does not descend from.

```bash
git push --force-with-lease origin main
```

`--force` overwrites the remote no matter what, including a colleague's work pushed five minutes ago. `--force-with-lease` **only overwrites if the remote is still where you last saw it**, and refuses otherwise.

It refused in your repo, correctly: `filter-branch` had also rewritten the local record of `origin/main`, so the lease compared against a stale value. A `git fetch` to learn where origin really was, then the push succeeded.

> Prefer `--force-with-lease`. Only use `--force` when you know exactly why the lease failed.

---

## 11 · Mistakes you will make at least once

| Symptom | Cause | Fix |
|---|---|---|
| Committed an old version | Edited after `git add` | `git status` before committing; add again |
| `node_modules` committed | Added before `.gitignore` existed | `git rm -r --cached node_modules` |
| `.gitignore` "not working" | The file is already tracked | `git rm --cached` it first |
| "Please tell me who you are" | No `user.name` / `user.email` | Set them, `--local` for one repo |
| Committed on the wrong branch | Forgot to switch | `git switch -c right-branch` then reset the old one |
| Lost work after a hard reset | `reset --hard` discards the working tree | `git reflog` — it remembers |
| Push rejected | The remote has commits you do not | `git pull` first |
| Force-push wiped a colleague's work | Used `--force` | Use `--force-with-lease` |
| Conflict markers shipped to production | Forgot to delete `<<<<<<<` | Search for them before committing |

---

## 12 · Check yourself

1. Does Git store snapshots or differences?
2. Name the three areas and what moves between them.
3. What exactly does `git add` do to a file you edit afterwards?
4. What is the difference between `git diff` and `git diff --staged`?
5. Why is the commit summary written in the imperative?
6. Why does `.gitignore` not work on an already-tracked file?
7. What is a branch, in one sentence?
8. What does `--no-ff` change about a merge, and why would you want it?
9. Why does editing a commit message change its SHA?
10. What does `--force-with-lease` protect you from that `--force` does not?

---

## 13 · Today's deliverable

- [ ] One repository for the whole roadmap
- [ ] A `.gitignore` covering `.DS_Store`, `node_modules/`, `.env`, `*.zip`
- [ ] Every file of weeks 1 and 2 committed
- [ ] `git status` reports a clean tree
- [ ] At least one branch created, committed on, and merged
- [ ] The merge visible in `git log --oneline --graph`
- [ ] Commit messages that explain **why**

**Then do this:** run `git log --oneline --graph --all`, then `git show <sha>` on your first commit. That is your work, recorded. Then run `git reflog` — it lists every position `HEAD` has held, including commits you thought you had thrown away. It is the safety net almost nobody knows exists until they need it.

---

## Appendix — what this actually produced

```
*   Merge pull request #1 from SaiNik3699/add-github-pages
|\
| * Add a landing page for GitHub Pages
|/
*   Fix three dead links in the week 2 day 3 cards
*   Update week 2 day 2 gallery to its current state
*   Merge branch 'add-gitattributes'
|\
| * Mark generated documents as binary
|/
*   Add weeks 1 and 2 of the full stack roadmap
```

The commands, in order:

```bash
git config --local user.name  "Rudraraju Sai Nikhil Varma"
git config --local user.email "nikhilvarmarudraraju66@gmail.com"

git add .claude/launch.json
git commit -F -                      # the first commit: 96 files

git switch -c add-gitattributes      # BRANCH
git add .gitattributes
git commit -m "Mark generated documents as binary"

git switch main
git merge --no-ff add-gitattributes  # MERGE, with a merge commit
git branch -d add-gitattributes

git add "week 2/day2/index.html" "week 2/day2/style.css"
git commit -m "Update week 2 day 2 gallery to its current state"
```

---

**Tomorrow — Day 5:** GitHub. `push`, `pull`, pull requests and Pages — the day this history leaves your laptop and the pages get real URLs.
