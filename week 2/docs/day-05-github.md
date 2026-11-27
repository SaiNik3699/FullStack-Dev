# Week 2, Day 5 — GitHub: push, pull, pull requests, Pages

**Week 2 · Friday**

| | |
|---|---|
| **Learn** | `push`, `pull`, pull requests, GitHub Pages |
| **Do** | Publish a page on GitHub Pages |
| **Result** | https://sainik3699.github.io/FullStack-Dev/ |

> Yesterday gave your work a history. Today that history leaves your laptop, and your pages get real URLs instead of `localhost`.

---

## 1 · Git is not GitHub

| | Git | GitHub |
|---|---|---|
| What it is | A program on your machine | A website that hosts Git repositories |
| Works offline | **Yes, entirely** | No |
| Made by | Linus Torvalds, 2005 | A company, 2008 |
| Alternatives | None really | GitLab, Bitbucket, Codeberg |

Everything yesterday — commits, branches, merges — happened with **no internet at all**. GitHub adds a shared copy that other people (and GitHub Pages) can reach.

A **remote** is just a nickname for a URL where another copy of the repository lives. `origin` is the conventional name for the main one.

```bash
git remote -v                                             # list them
git remote add origin https://github.com/user/repo.git    # add one
```

---

## 2 · Authentication — where everybody gets stuck

GitHub stopped accepting account passwords over HTTPS in 2021. You need one of three things:

| Method | Setup | Good for |
|---|---|---|
| **GitHub CLI** | `brew install gh` then `gh auth login` | Easiest, and you need `gh` for pull requests anyway |
| **Personal Access Token** | Create at github.com/settings/tokens, use it **as the password** | No install needed |
| **SSH key** | `ssh-keygen`, then add the public key to GitHub | No tokens to expire |

> Your GitHub **password is not your password** for git over HTTPS. The token is.

On a Mac, `credential.helper = osxkeychain` stores whatever you use the first time, so you are asked once.

---

## 3 · push

```bash
git push -u origin main    # first time: also set the tracking link
git push                   # every time after
```

Push sends **commits**, not files. If a commit does not exist, pushing does nothing — which is why yesterday's `git commit` had to come first.

The `-u` (`--set-upstream`) is the part worth understanding: it records that local `main` corresponds to `origin/main`. After that, plain `git push` and `git pull` know where to go.

### When push is rejected

```
! [rejected]  main -> main (fetch first)
```

The remote has commits you do not. Somebody else pushed, or you pushed from another machine. **`git pull` first**, then push. Never reach for `--force` to make a rejection go away — that is how you delete someone else's work.

---

## 4 · fetch vs pull

```bash
git fetch     # download, change nothing in your working tree
git pull      # fetch AND merge into your current branch
```

`git pull` is `fetch` + `merge` in one step. `fetch` alone is the cautious version: it updates your `origin/main` pointer so you can look at what arrived before deciding.

```bash
git fetch
git log main..origin/main     # what they have that I do not
git merge origin/main         # ...now bring it in
```

**Pull before you start work, not just before you push.** It is far easier to build on top of someone's change than to merge it in afterwards.

---

## 5 · Pull requests

A pull request is **not a Git feature**. Git has no idea they exist. It is a GitHub feature: a page attached to a branch, where a change can be discussed and reviewed before it reaches `main`.

> "Please **pull** my branch into yours" — hence the name.

### Why bother, working alone?

- It gives you a diff of the whole change in one view, which catches things
- It records *why* a change happened, beyond the commit message
- It is how every team works, so the habit is worth having before you need it

### The cycle

```bash
git switch -c add-github-pages      # 1. branch
#   ...make the change...
git add index.html style.css
git commit -m "Add a landing page for GitHub Pages"
git push -u origin add-github-pages # 2. push the BRANCH

gh pr create --title "..." --body "..."   # 3. open the PR
gh pr view --web                          # read it
gh pr merge 1 --merge --delete-branch     # 4. merge, tidy up

git switch main
git pull                                  # 5. bring the merge down
```

Step 5 catches people: merging happens **on GitHub**, so your local `main` is behind until you pull.

### Merge, squash, or rebase

| Option | Result |
|---|---|
| `--merge` | Keeps every commit, adds a merge commit. Honest history |
| `--squash` | Flattens the branch into one commit. Tidy, but loses the steps |
| `--rebase` | Replays commits onto main. Linear, but rewrites them |

For learning, `--merge` is the clearest: you can see the branch in `git log --graph`.

---

## 6 · GitHub Pages

Free static hosting, straight from a repository.

| | |
|---|---|
| Serves | Static files only — HTML, CSS, JS, images |
| Does not run | PHP, Python, Node. **No server-side code at all** |
| URL | `https://<user>.github.io/<repo>/` |
| Source | A branch and a folder — usually `main` and `/` |
| Build | A minute or two; the first one is slowest |

```bash
gh api -X POST repos/USER/REPO/pages \
  -f "source[branch]=main" -f "source[path]=/"
```

Or in the web UI: **Settings → Pages → Source → main → /(root)**.

### It serves the root, so the root needs an index.html

This is the thing that catches everyone. Pages looks for `index.html` at whatever folder you point it at. Your repo had day folders but **nothing at the root**, so the site would have been a 404.

That is why today's deliverable was writing one — a landing page linking all eight day pages.

### Relative links, always

```html
<a href="week%201/day2/index.html">   <!-- works locally AND published -->
<a href="/week%201/day2/index.html">  <!-- breaks: / is the DOMAIN root -->
```

A leading slash means the root of `sainik3699.github.io`, not of your project. On a project site the repo name sits in the path, so absolute paths miss by one level.

> **Spaces are not legal in URLs.** Your folders are `week 1` and `week 2`, so every link encodes the space as `%20`. It works — but `week-1` would have been cleaner, and renaming them is worth doing before the repo grows.

---

## 7 · Checking it actually worked

Do not trust "deployment succeeded". Check the thing itself:

```bash
curl -s -o /dev/null -w "%{http_code}\n" https://sainik3699.github.io/FullStack-Dev/
```

`200` means it is there. `404` means Pages is still building, or there is no `index.html` where you pointed it.

Then check the **linked** pages and their assets, not just the landing page. A page can return 200 while its stylesheet 404s, and it will simply look unstyled:

```bash
curl -s -o /dev/null -w "%{http_code}\n" \
  https://sainik3699.github.io/FullStack-Dev/week%201/day4/style.css
```

All ten pages and their assets were checked this way today. Every one returned 200.

---

## 8 · Mistakes you will make at least once

| Symptom | Cause | Fix |
|---|---|---|
| `could not read Username` | No credential stored | `gh auth login`, or use a token |
| Password rejected | GitHub stopped accepting them in 2021 | Use a token as the password |
| Push rejected, "fetch first" | The remote has commits you lack | `git pull`, then push |
| Pushed but GitHub shows nothing | You pushed a branch, not `main` | Open a PR, or push `main` |
| Local `main` behind after merging a PR | The merge happened on GitHub | `git pull` |
| Pages shows 404 | No `index.html` at the chosen root | Add one |
| Pages shows the README | No `index.html` — it falls back | Add one |
| Styles missing when published | Absolute paths starting with `/` | Use relative paths |
| Page works locally, 404 online | Filename case — GitHub is case-sensitive, macOS is not | Match the case exactly |
| Changes not appearing | Pages is still building, or browser cache | Wait a minute; hard-reload |

---

## 9 · Check yourself

1. What is the difference between Git and GitHub?
2. What is a remote, and what does `origin` mean?
3. Why will your GitHub password not work for `git push`?
4. What does the `-u` in `git push -u origin main` do?
5. What does a "fetch first" rejection mean, and what is the wrong fix?
6. What is the difference between `fetch` and `pull`?
7. Is a pull request a Git feature or a GitHub feature?
8. After merging a PR on GitHub, why is your local `main` still behind?
9. What can GitHub Pages **not** do?
10. Why does `/week 1/day2/index.html` break on a project site?

---

## 10 · Today's deliverable

- [ ] A remote named `origin` pointing at your GitHub repository
- [ ] Authentication working, so `git push` does not prompt
- [ ] `main` pushed, with `-u` so it tracks `origin/main`
- [ ] One branch pushed and opened as a pull request
- [ ] The PR merged, the branch deleted, the merge pulled down locally
- [ ] An `index.html` at the repository root
- [ ] GitHub Pages enabled on `main` at `/`
- [ ] The live URL returning **200**, and every linked page too

**Then do this:** open your live site on your phone. Not the simulator in DevTools — your actual phone, over mobile data with wifi off. That is the first time your work has existed somewhere other than your laptop, and the responsive work from Tuesday is suddenly doing a real job.

---

## Appendix — what was published

```
https://sainik3699.github.io/FullStack-Dev/

  /                               the landing page
  /week%201/day2/index.html       bio page, no CSS
  /week%201/day3/index.html       contact form, semantic tags
  /week%201/day4/index.html       the bio page, styled
  /week%201/day5/index.html       navbar + card row, Flexbox
  /week%201/day6/index.html       build day, finished page
  /week%202/day1/index.html       photo gallery, CSS Grid
  /week%202/day2/index.html       responsive, mobile-first
  /week%202/day3/index.html       buttons and cards, transitions
```

All ten returned HTTP 200, as did their stylesheets, the avatar, and the
nine gallery images.

```
*   Merge pull request #1 from SaiNik3699/add-github-pages
|\
| * Add a landing page for GitHub Pages
|/
*   Fix three dead links in the week 2 day 3 cards
```

---

**Tomorrow — Day 6:** build day. A responsive landing page for a fake startup, live on GitHub Pages. You now own the whole pipeline: branch, commit, PR, merge, publish.
