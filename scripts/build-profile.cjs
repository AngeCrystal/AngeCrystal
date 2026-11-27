const fs = require('node:fs');
const site = 'https://angecrystal.github.io/AngeCrystal/';
// GitHub renders native Markdown and static local assets. The interactive terminal lives on Pages.
const header = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="240" viewBox="0 0 1200 240" role="img" aria-labelledby="title desc">
<title id="title">AngeCrystal — AI agents and systems</title><desc id="desc">Building small systems. Exploring what lies underneath.</desc>
<defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#101721"/><stop offset="1" stop-color="#201b30"/></linearGradient></defs>
<rect width="1200" height="240" rx="16" fill="url(#bg)"/>
<path d="M0 239H1200" stroke="#a895cf" stroke-opacity=".3"/>
<g fill="none" stroke="#8e83ab" stroke-opacity=".3"><path d="M850 61L976 120L1093 53M976 120L1110 184M850 61L848 186L976 120M1093 53L1110 184L848 186"/><circle cx="976" cy="120" r="79" stroke-dasharray="3 8"/></g>
<g fill="#bba1e4"><circle cx="850" cy="61" r="5"/><circle cx="1093" cy="53" r="5"/><circle cx="1110" cy="184" r="5"/><circle cx="848" cy="186" r="5"/></g>
<path d="M976 95L1001 120L976 145L951 120Z" fill="#bba1e4" fill-opacity=".12" stroke="#cfb9ef"/>
<path d="M970 120H982M976 114V126" stroke="#d8caef"/>
<text x="50" y="54" font-family="monospace" font-size="13" letter-spacing="3" fill="#b3d2c9">AI AGENTS / SYSTEMS / OPEN EXPLORATION</text>
<text x="46" y="131" font-family="system-ui,Segoe UI,sans-serif" font-size="58" font-weight="600" letter-spacing="-2" fill="#eeeaf5">AngeCrystal</text>
<text x="50" y="181" font-family="system-ui,Segoe UI,sans-serif" font-size="19" fill="#b7b4c8">Building small systems. Exploring what lies underneath.</text>
</svg>`;
fs.writeFileSync('assets/profile-header.svg',header+'\n');
for (const [name,label,fg,bg] of [['openai','OpenAI','#d2e8df','#19352f'],['anthropic','Anthropic','#f1d6c8','#3c2c29']]) {
 fs.writeFileSync(`assets/badges/${name}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" width="126" height="30" viewBox="0 0 126 30" role="img" aria-label="${label}"><rect x=".5" y=".5" width="125" height="29" rx="6" fill="${bg}" stroke="${fg}" stroke-opacity=".2"/><path d="M13 10L18 15L13 20L8 15Z" fill="none" stroke="${fg}"/><text x="27" y="19" font-family="Verdana,sans-serif" font-size="12" fill="${fg}">${label}</text></svg>\n`);
}
const sharedTop = `<p><img src="assets/profile-header.svg" width="100%" alt="AngeCrystal · AI agents and systems · Building small systems, exploring what lies underneath."></p>`;
const zh = `${sharedTop}

<p align="center"><a href="#selected-work">代表项目</a> &nbsp; / &nbsp; <a href="#exploration">技术探索</a> &nbsp; / &nbsp; <a href="${site}">打开交互终端 ↗</a> &nbsp; / &nbsp; <a href="README.en.md">English</a></p>

<img align="right" src="assets/crystal-atelier.png" width="300" alt="个人形象插画：星空窗边的动漫角色与工作台。">

### 从模型的下一步，到程序的下一层。

我是 **AngeCrystal**，正在通过项目探索 **AI Agent 与系统编程**。

我关心模型如何使用工具、维护上下文，并把提案变成可检查的执行；也喜欢沿着程序往下走，理解内存、调度与并发。

这个 GitHub 记录我的实现、实验与学习过程。代码之外，留一点空间给故事和想象。

<br clear="all">

<a id="selected-work"></a>
## Selected work

### [PatchPilot ↗](https://github.com/AngeCrystal/patchpilot)
**Python · Coding agent · Tool execution**

把模型提出的代码修改接成一条可检查的流程：读取、提案、差异预览、批准、写入与测试。探索工具边界、上下文管理，以及失败结果如何被准确记录。

[阅读实现](https://github.com/AngeCrystal/patchpilot) · [项目说明](web/content/zh/projects/patchpilot.md)

### [mini-renderer ↗](https://github.com/AngeCrystal/mini-renderer)
**C++ · OpenGL · Graphics fundamentals**

从窗口、着色器和三角形开始，理解代码如何经过图形管线成为屏幕上的像素。

[阅读实现](https://github.com/AngeCrystal/mini-renderer) · [项目说明](web/content/zh/projects/mini-renderer.md)

<a id="exploration"></a>
## Exploration

- **Agent engineering** — 工具调用、执行边界与上下文压缩。[打开笔记 →](web/content/zh/agent-notes.md)
- **Systems underneath** — xv6、内存分配器，以及对调度和并发的学习。[沿着程序往下看 →](web/content/zh/systems.md)
- **Learning by building** — 把“实现完成”与“自己理解”分开记录。[我的实践方式 →](web/content/zh/learning.md)

### AI ecosystem

<p><a href="https://openai.com/"><img src="assets/badges/openai.svg" height="30" alt="OpenAI"></a> &nbsp; <a href="https://www.anthropic.com/"><img src="assets/badges/anthropic.svg" height="30" alt="Anthropic"></a></p>

关注模型、编码助手与 Agent 工具的演进，把具体问题带回自己的实验中。

---

### A different way to explore

[**进入 Crystal Terminal ↗**](${site}) — 一个可以输入命令的个人工作台。试试 <code>/projects</code>、<code>/agent-notes</code> 或 <code>/hobby</code>，按自己的顺序继续了解我。

<sub>Somewhere between a system call and a story.</sub>
`;
const en = `${sharedTop}

<p align="center"><a href="#selected-work">Selected work</a> &nbsp; / &nbsp; <a href="#exploration">Exploration</a> &nbsp; / &nbsp; <a href="${site}en/">Open terminal ↗</a> &nbsp; / &nbsp; <a href="README.md">中文</a></p>

<img align="right" src="assets/crystal-atelier.png" width="300" alt="Personal illustration: an anime character at a desk beside a starry window.">

### From a model's next step to a program's next layer.

I'm **AngeCrystal**, exploring **AI agents and systems programming** through hands-on projects.

I'm interested in how models use tools, manage context, and turn proposals into inspectable execution. I also like looking beneath a program: memory, scheduling, and concurrency.

This GitHub holds implementations, experiments, and things I'm learning. Outside the code, there's room for stories and imagination.

<br clear="all">

<a id="selected-work"></a>
## Selected work

### [PatchPilot ↗](https://github.com/AngeCrystal/patchpilot)
**Python · Coding agent · Tool execution**

An inspectable path from model-proposed edits to execution: read, propose, preview, approve, write, and test. Exploring tool boundaries, context management, and accurate reporting when things fail.

[Explore the code](https://github.com/AngeCrystal/patchpilot) · [Project notes](web/content/en/projects/patchpilot.md)

### [mini-renderer ↗](https://github.com/AngeCrystal/mini-renderer)
**C++ · OpenGL · Graphics fundamentals**

Starting with a window, shaders, and a triangle to understand how code travels through a graphics pipeline and becomes pixels.

[Explore the code](https://github.com/AngeCrystal/mini-renderer) · [Project notes](web/content/en/projects/mini-renderer.md)

<a id="exploration"></a>
## Exploration

- **Agent engineering** — Tool calls, execution boundaries, and context compression. [Open the notes →](web/content/en/agent-notes.md)
- **Systems underneath** — Learning through xv6, memory allocators, scheduling, and concurrency. [Look beneath a program →](web/content/en/systems.md)
- **Learning by building** — Tracking implementation and understanding separately. [How I practice →](web/content/en/learning.md)

### AI ecosystem

<p><a href="https://openai.com/"><img src="assets/badges/openai.svg" height="30" alt="OpenAI"></a> &nbsp; <a href="https://www.anthropic.com/"><img src="assets/badges/anthropic.svg" height="30" alt="Anthropic"></a></p>

Following models, coding assistants, and agent tools, then bringing concrete questions back into my own experiments.

---

### A different way to explore

[**Enter Crystal Terminal ↗**](${site}en/) — A personal workbench you can explore with commands. Try <code>/projects</code>, <code>/agent-notes</code>, or <code>/hobby</code> and follow your own path.

<sub>Somewhere between a system call and a story.</sub>
`;
fs.writeFileSync('README.md',zh);
fs.writeFileSync('README.en.md',en);
