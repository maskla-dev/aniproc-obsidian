const { Plugin } = require("obsidian");

module.exports = class AniprocPlugin extends Plugin {
  onload() {
    this.registerMarkdownCodeBlockProcessor("aniproc", (source, el) => {
      const pre = el.createEl("pre", { cls: "aniproc-code-block" });
      const code = pre.createEl("code");
      code.textContent = source;
    });
  }
};
