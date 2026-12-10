// Case files theme: adds a "case file" bar to the top of every task page
(function () {
  function addBar() {
    if (document.querySelector('.case-bar')) return;
    var parts = location.pathname.split('/').filter(Boolean);
    var file = decodeURIComponent(parts.pop() || '');
    var folder = parts.pop() || '';
    var weekMatch = /^week(\d+)(?:-(\d+))?$/.exec(folder);
    var week = weekMatch ? 'Week ' + weekMatch[1] + (weekMatch[2] && weekMatch[2] !== '1' ? '-' + weekMatch[2] : '') : 'Project';
    var anchor = weekMatch ? '#week-' + weekMatch[1] + (weekMatch[2] && weekMatch[2] !== '1' ? '-' + weekMatch[2] : '') : '';
    var prefix = weekMatch ? '../' : '';
    var name = file.replace(/\.html?$/i, '').replace(/[-_]+/g, ' ');

    var bar = document.createElement('div');
    bar.className = 'case-bar';
    bar.setAttribute('role', 'navigation');
    bar.setAttribute('aria-label', 'Case file');
    bar.innerHTML =
      '<a href="' + prefix + 'index.html' + anchor + '" target="_top">\u2190 All case files</a>' +
      '<span class="case-id"></span>' +
      '<span class="case-stamp">Classified</span>';
    bar.querySelector('.case-id').textContent = 'Case file \u00B7 ' + week + ' \u00B7 ' + name;
    // pages whose <body> is a flex or grid box: keep the bar on its own row
    var display = getComputedStyle(document.body).display;
    if (display.indexOf('flex') !== -1) {
      document.body.style.flexWrap = 'wrap';
      bar.style.flex = '0 0 100%';
    } else if (display.indexOf('grid') !== -1) {
      bar.style.gridColumn = '1 / -1';
    }
    document.body.insertBefore(bar, document.body.firstChild);
  }
  if (document.body) addBar();
  else document.addEventListener('DOMContentLoaded', addBar);
})();