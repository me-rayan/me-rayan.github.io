# Post Templates

Templates for the posts on this site. The `docs` folder is not part of the built site, so nothing here is published.

## Which Template to Use

| Template                  | Use it for                                                           | Categories                |
| ------------------------- | -------------------------------------------------------------------- | ------------------------- |
| `certification-review.md` | A review of a certification or course                                | `[Certifications]`        |
| `lab-writeup.md`          | A machine or lab walkthrough, such as Hack The Box, TryHackMe or CWL | `[Write-ups, <Platform>]` |
| `ctf-writeup.md`          | One CTF challenge                                                    | `[Write-ups, CTF]`        |
| `research-article.md`     | Your own testing and findings, such as AI red teaming experiments    | `[Research, <Topic>]`     |
| `project-post.md`         | Presenting a tool or project you built                               | `[Projects]`              |
| `study-notes.md`          | Notes or a cheat sheet on one topic                                  | `[Notes, <Topic>]`        |

## Starting a Post

1. Copy the template to `_drafts/<post-slug>.md`.
2. Fill in the front matter, then write. The `<!-- comments -->` are guidance, so delete them as you go.
3. Put images in `assets/img/posts/<post-slug>/`.
4. Preview drafts with `bundle exec jekyll s --drafts`.
5. When it is ready, move the file to `_posts/YYYY-MM-DD-<post-slug>.md`.

## Conventions

- **Title:** the name of the thing, then the type of post, such as `AI-RTA Review` or `Machine Name Write-up`.
- **Categories:** at most two, a main one and a sub one, as in the table above.
- **Tags:** lowercase, with words joined by hyphens, such as `active-directory`.
- **Description:** one sentence. It is shown in search results and link previews.
- **`disclaimer: true`:** adds the safety notice at the top of the post. Use it on every offensive post.
- **Images:** give each one alt text, and keep each file under about 300 KB.

## Never Publish

- Exam content, exam flags, or an exam's attack path.
- Flags or solutions for challenges that are still active, unless the platform allows it.
- Anything from a system you were not authorized to test.
- A finding in a real product before its vendor has had the chance to fix it.
