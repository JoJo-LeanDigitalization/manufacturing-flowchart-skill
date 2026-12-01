// Distribution addition for the manufacturing palette. The live Skill is served from the same package.
(() => {
  let attempts = 0;
  function install() {
    if (typeof Menus === 'undefined') {
      if (++attempts < 600) setTimeout(install, 100);
      return;
    }
    const original = Menus.prototype.get;
    const seen = new WeakSet();
    Menus.prototype.get = function(name) {
      const menu = original.call(this, name);
      if (name === 'help' && menu && !seen.has(menu)) {
        seen.add(menu);
        const show = menu.funct;
        menu.funct = function(popup, parent, ...rest) {
          popup.addItem('制造流程图绘制帮助', null, () => window.open('/handbook/', '_blank', 'noopener'), parent);
          popup.addSeparator(parent);
          return show.call(this, popup, parent, ...rest);
        };
      }
      return menu;
    };
  }
  install();
})();
