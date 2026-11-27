---
title: AI-RTA Review
date: 2026-10-31 12:00:00 +0100
categories: [Certifications]
tags: [cwl, ai-red-teaming]
description: A short, cheap and hands-on first step into AI red teaming. Great for learning how LLM apps, MCP and RAG get attacked, but too light to stand on its own.
certification:
  provider: CWL
  badge: /assets/img/posts/ai-rta-review/badge.webp
  rating: 3.5
  status: Passed
  # proof: your CWL credential link, if you ever want it public (it shows your real name)
---

AI Red Team Analyst (AI-RTA) is CyberWarFare Labs' entry-level course on attacking AI applications: prompt injection, MCP, RAG and agents, mapped to MITRE ATLAS and the OWASP Top 10 for LLM Applications. There's no proctored exam. You go through the material, then earn the certificate in a challenge lab by submitting 10 flags. It's short and cheap, and it taught me more than I expected for the price. Just don't expect it to go deep.

## At a Glance

| Item           | Details                                                                   |
| -------------- | ------------------------------------------------------------------------- |
| **Provider**   | CyberWarFare Labs                                                         |
| **Level**      | Beginner                                                                  |
| **Format**     | Videos and PDFs, hands-on labs, then a 30-day challenge lab with 10 flags |
| **Cost**       | $49                                                                       |
| **Time Spent** | Under 3 hours                                                             |
| **Result**     | Certified on the first try                                                |

## Why I Took It

AI is getting plugged into everything now, with tools, agents and MCP servers attached, and I wanted to see how all of that breaks from the attacker's side. That's where I'm heading anyway: red teaming, with AI as my specialty. AI-RTA was cheap, practical and short, so it was the easiest way to start.

## My Background Before Starting

I'm comfortable with Python and the basics of web security. On the AI side, I had built that RAG chatbot with a local model, so I knew how retrieval works from the builder's side. What I didn't know was MCP, or how any of this looks when you're the one attacking it. You don't need machine learning math here. If you can read Python and understand an HTTP request, you'll be fine.

## Course Material

The material lives on CWL's Cyber Range Platform as videos and PDFs, split into a few parts:

- **AI red teaming fundamentals:** methodology, attack surfaces, MITRE ATLAS and the OWASP LLM Top 10.
- **AI and LLM foundations:** tokens, embeddings, context windows and transformers, just enough to understand what you're attacking.
- **LLM and agent security:** prompt injection, jailbreaks, and a big chunk on MCP, from its trust model to malicious servers and tool abuse.
- **RAG and model security:** RAG poisoning, then data poisoning, model extraction, backdoors and evasion.

## Labs

The labs are small vulnerable apps you download and run yourself, mostly Flask apps and MCP servers. I liked that a lot, because when an attack worked I could open the source and see exactly why. Each MCP lab isolates one problem (a malicious server, a typosquatted tool, command injection, too many permissions), which keeps things clear. They're not big enterprise networks, but at this level that's the right choice.

## The Final Challenge

There's no proctored exam. The last step is a challenge lab: an AI app to attack, 30 days of access, and 10 flags to submit. Most of them are answers you pick up along the way, and the last one is the real flag. I won't go into the target itself, but I'll say this much: memorized tricks won't carry you. What worked for me was mapping every component first (the model, what it retrieves, the tools it can call, and what sits behind them) and only then looking for the weak link.

## What I Liked

- Cheap, especially on sale
- MCP and agent attacks, which most courses still skip
- Labs you run and read yourself
- The challenge lab makes you chain things together instead of answering trivia

## What Could Be Better

- It's short. Under 3 hours for me, so it's an introduction, not real depth.
- The model attacks section is theory only.
- No proctored exam, so the certificate carries less weight than exam-based ones.
- A few local labs need an API key or a local model before they run.

## Tips

1. Get a local model running with Ollama before you start, so the labs don't cost you API credit.
2. Make sure you really understand MCP: what a tool is, how it's described, and how the model decides to call it.
3. Finish the material before you open the challenge lab. Lab access is limited (30 days on the basic plan), so don't spend it reading slides.
4. In the challenge, map the whole system before attacking anything, and take notes as you go.

## Who Is It For

Anyone who wants a first hands-on look at AI red teaming without spending much: students, pentesters curious about LLM attacks, and developers building AI features who want to see how they get broken. If you already test LLM apps for a living, you can skip it.

## Final Thoughts

I'm giving it 3.5 out of 5. For the price it's good value, and the MCP and RAG content is more current than most paid courses. But it's short, the model attacks part is theory only, and without a real exam it doesn't prove as much as other certifications. Take it as a first step, which is how I used it. Next for me is HTB's AI Red Teamer path, to go deeper.
