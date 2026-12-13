'use strict';
'require baseclass';
'require ui';

var ICONS = {
	status: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
	system: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
	network: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
	pon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
	services: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
	vpn: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
	firewall: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>',
	wireless: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>',
	storage: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
	terminal: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
	package: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16.5 9.4l-9-5.19"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
	power: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18.36 6.64a9 9 0 1 1-12.73 0"/><line x1="12" y1="2" x2="12" y2="12"/></svg>',
	logout: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
	sun: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
	moon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
	grid: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>'
};

function pickIcon(key) {
	var k = String(key || '').toLowerCase();
	if (k.indexOf('pon') !== -1 || k.indexOf('optic') !== -1) return ICONS.pon;
	if (k.indexOf('status') !== -1 || k.indexOf('overview') !== -1 || k.indexOf('realtime') !== -1 || k.indexOf('processes') !== -1 || k.indexOf('log') !== -1) return ICONS.status;
	if (k.indexOf('firewall') !== -1) return ICONS.firewall;
	if (k.indexOf('wifi') !== -1 || k.indexOf('wireless') !== -1) return ICONS.wireless;
	if (k.indexOf('samba') !== -1 || k.indexOf('ksmbd') !== -1 || k.indexOf('mount') !== -1 || k.indexOf('hd_idle') !== -1 || k.indexOf('disk') !== -1) return ICONS.storage;
	if (k.indexOf('ttyd') !== -1 || k.indexOf('terminal') !== -1 || k.indexOf('ssh') !== -1) return ICONS.terminal;
	if (k.indexOf('package') !== -1 || k.indexOf('opkg') !== -1 || k.indexOf('flash') !== -1) return ICONS.package;
	if (k.indexOf('vpn') !== -1 || k.indexOf('wireguard') !== -1 || k.indexOf('tailscale') !== -1 || k.indexOf('dae') !== -1 || k.indexOf('xray') !== -1) return ICONS.vpn;
	if (k.indexOf('reboot') !== -1) return ICONS.power;
	if (k.indexOf('network') !== -1 || k.indexOf('interface') !== -1 || k.indexOf('dhcp') !== -1 || k.indexOf('route') !== -1 || k.indexOf('diag') !== -1) return ICONS.network;
	if (k.indexOf('service') !== -1 || k.indexOf('sqm') !== -1 || k.indexOf('upnp') !== -1 || k.indexOf('iptv') !== -1) return ICONS.services;
	if (k.indexOf('system') !== -1 || k.indexOf('admin') !== -1 || k.indexOf('startup') !== -1 || k.indexOf('crontab') !== -1) return ICONS.system;
	return ICONS.grid;
}

function svgEl(markup) {
	var span = E('span', { 'class': 'onu-svg-wrap' });
	span.innerHTML = markup;
	return span;
}

return baseclass.extend({
	__init__: function() {
		this.categories = [];
		this.directActions = [];
		this.allItems = [];
		this.activeCatIndex = 0;
		this.drawerOpen = false;
		this.searchHighlight = 0;
		this.bindThemeToggle();
		ui.menu.load().then(L.bind(this.render, this));
	},

	bindThemeToggle: function() {
		var btn = document.getElementById('onu-mode-toggle');
		if (!btn) return;
		var sync = function() {
			var dark = document.documentElement.getAttribute('data-onu-mode') !== 'light';
			btn.innerHTML = dark ? ICONS.sun : ICONS.moon;
		};
		sync();
		btn.addEventListener('click', function() {
			var next = document.documentElement.getAttribute('data-onu-mode') === 'light' ? 'dark' : 'light';
			document.documentElement.setAttribute('data-onu-mode', next);
			document.documentElement.setAttribute('data-darkmode', next === 'dark' ? 'true' : 'false');
			try { localStorage.setItem('openonu-theme-mode', next); } catch (e) {}
			sync();
		});
	},

	render: function(tree) {
		var node = tree;
		var url = '';

		this.renderModeMenu(tree);

		if (L.env.dispatchpath.length >= 3) {
			for (var i = 0; i < 3 && node; i++) {
				node = node.children[L.env.dispatchpath[i]];
				url = url + (url ? '/' : '') + L.env.dispatchpath[i];
			}
			if (node)
				this.renderTabMenu(node, url);
		}

		var rootUrl = L.env.dispatchpath[0] || '';
		var rootNode = rootUrl && tree.children ? tree.children[rootUrl] : tree;
		this.buildMenuModel(rootNode || tree, rootUrl);
		this.renderTopNav();
		this.renderDrawerShell();
		this.bindDrawerEvents();
	},

	buildMenuModel: function(tree, baseUrl) {
		var topChildren = ui.menu.getChildren(tree);
		var dp = L.env.dispatchpath || [];
		this.categories = [];
		this.directActions = [];
		this.allItems = [];

		for (var i = 0; i < topChildren.length; i++) {
			var cat = topChildren[i];
			var catPath = (baseUrl ? baseUrl + '/' : '') + cat.name;
			var subChildren = ui.menu.getChildren(cat);
			var isCatActive = (dp[1] === cat.name);

			if (subChildren.length === 0) {
				this.directActions.push({
					name: cat.name,
					title: _(cat.title),
					url: L.url(catPath),
					path: catPath,
					active: isCatActive
				});
				continue;
			}

			if (isCatActive)
				this.activeCatIndex = this.categories.length;

			var items = [];
			for (var j = 0; j < subChildren.length; j++) {
				var sub = subChildren[j];
				var subPath = catPath + '/' + sub.name;
				var entry = {
					name: sub.name,
					title: _(sub.title),
					catName: cat.name,
					catTitle: _(cat.title),
					url: L.url(subPath),
					path: subPath,
					active: (dp[1] === cat.name && dp[2] === sub.name)
				};
				items.push(entry);
				this.allItems.push(entry);
			}

			this.categories.push({
				name: cat.name,
				title: _(cat.title),
				path: catPath,
				active: isCatActive,
				items: items
			});
		}
	},

	renderTopNav: function() {
		var ul = document.getElementById('topmenu');
		if (!ul) return;
		ul.innerHTML = '';

		var self = this;
		this.categories.forEach(function(cat, idx) {
			var btn = E('button', {
				'type': 'button',
				'class': 'onu-nav-btn' + (cat.active ? ' is-current' : ''),
				'data-cat-idx': String(idx),
				'click': function(ev) {
					ev.preventDefault();
					ev.stopPropagation();
					if (self.drawerOpen && self.activeCatIndex === idx && !self.getSearchQuery()) {
						self.closeDrawer();
					} else {
						self.openDrawer(idx, false);
					}
				},
				'mouseenter': function() {
					if (self.drawerOpen && !self.getSearchQuery() && self.activeCatIndex !== idx) {
						self.selectCategory(idx);
					}
				}
			}, [
				E('span', {}, cat.title),
				E('span', { 'class': 'onu-nav-caret' }, '▾')
			]);
			ul.appendChild(E('li', {}, [btn]));
		});

		ul.style.display = '';
	},

	renderDrawerShell: function() {
		var tabsEl = document.getElementById('onu-drawer-tabs');
		var actionsEl = document.getElementById('onu-drawer-actions');
		if (!tabsEl) return;
		tabsEl.innerHTML = '';

		var self = this;
		this.categories.forEach(function(cat, idx) {
			var tabBtn = E('button', {
				'type': 'button',
				'role': 'tab',
				'class': 'onu-drawer-tab' + (idx === self.activeCatIndex ? ' is-active' : '') + (cat.active ? ' is-current' : ''),
				'data-cat-idx': String(idx),
				'click': function() {
					self.clearSearch();
					self.selectCategory(idx);
				},
				'mouseenter': function() {
					if (window.innerWidth > 900 && !self.getSearchQuery()) {
						self.selectCategory(idx);
					}
				}
			}, [
				svgEl(pickIcon(cat.name)),
				E('span', { 'class': 'onu-drawer-tab-label' }, cat.title),
				E('span', { 'class': 'onu-drawer-tab-count' }, String(cat.items.length))
			]);
			tabsEl.appendChild(tabBtn);
		});

		if (actionsEl) {
			actionsEl.innerHTML = '';
			this.directActions.forEach(function(act) {
				var cls = 'onu-foot-action' + (act.name === 'logout' ? ' is-danger' : '');
				actionsEl.appendChild(E('a', { 'class': cls, 'href': act.url }, [
					act.name === 'logout' ? svgEl(ICONS.logout) : svgEl(pickIcon(act.name)),
					E('span', {}, act.title)
				]));
			});
		}

		this.renderModuleGrid(this.activeCatIndex);
	},

	selectCategory: function(idx) {
		if (idx < 0 || idx >= this.categories.length) idx = 0;
		this.activeCatIndex = idx;

		document.querySelectorAll('#onu-drawer-tabs .onu-drawer-tab').forEach(function(el, i) {
			el.classList.toggle('is-active', i === idx);
		});
		document.querySelectorAll('#topmenu .onu-nav-btn').forEach(function(el, i) {
			el.classList.toggle('is-open', i === idx);
		});

		this.renderModuleGrid(idx);
	},

	renderModuleGrid: function(idx) {
		var grid = document.getElementById('onu-module-grid');
		var titleEl = document.getElementById('onu-panel-title');
		var countEl = document.getElementById('onu-panel-count');
		var cat = this.categories[idx];
		if (!grid || !cat) return;

		if (titleEl) titleEl.textContent = cat.title;
		if (countEl) countEl.textContent = cat.items.length + ' ' + _('modules');

		grid.innerHTML = '';
		cat.items.forEach(function(item) {
			grid.appendChild(E('a', {
				'class': 'onu-module-card' + (item.active ? ' is-current' : ''),
				'href': item.url
			}, [
				E('div', { 'class': 'onu-module-icon' }, [svgEl(pickIcon(item.name + ' ' + item.catName))]),
				E('div', { 'class': 'onu-module-meta' }, [
					E('div', { 'class': 'onu-module-title' }, item.title),
					E('div', { 'class': 'onu-module-path' }, item.name)
				]),
				item.active ? E('span', { 'class': 'onu-active-dot', 'title': 'Active' }) : E('span', { 'class': 'onu-module-arrow' }, '→')
			]));
		});
	},

	renderSearchResults: function(query) {
		var grid = document.getElementById('onu-module-grid');
		var titleEl = document.getElementById('onu-panel-title');
		var countEl = document.getElementById('onu-panel-count');
		if (!grid) return;

		var q = query.trim().toLowerCase();
		if (!q) {
			this.renderModuleGrid(this.activeCatIndex);
			return;
		}

		var matches = this.allItems.filter(function(item) {
			return item.title.toLowerCase().indexOf(q) !== -1 ||
				item.name.toLowerCase().indexOf(q) !== -1 ||
				item.catTitle.toLowerCase().indexOf(q) !== -1 ||
				item.path.toLowerCase().indexOf(q) !== -1;
		});

		this.searchHighlight = 0;
		if (titleEl) titleEl.textContent = _('Search Results');
		if (countEl) countEl.textContent = matches.length + ' ' + _('matches');

		grid.innerHTML = '';
		if (matches.length === 0) {
			grid.appendChild(E('div', { 'class': 'onu-empty-state' }, _('No matching modules found.')));
			return;
		}

		matches.forEach(function(item, i) {
			grid.appendChild(E('a', {
				'class': 'onu-module-card' + (item.active ? ' is-current' : '') + (i === 0 ? ' is-focused' : ''),
				'href': item.url
			}, [
				E('div', { 'class': 'onu-module-icon' }, [svgEl(pickIcon(item.name + ' ' + item.catName))]),
				E('div', { 'class': 'onu-module-meta' }, [
					E('div', { 'class': 'onu-module-title' }, item.title),
					E('div', { 'class': 'onu-module-path' }, item.catTitle + ' · ' + item.name)
				]),
				E('span', { 'class': 'onu-module-arrow' }, '→')
			]));
		});
	},

	getSearchQuery: function() {
		var inp = document.getElementById('onu-search-input');
		return inp ? inp.value.trim() : '';
	},

	clearSearch: function() {
		var inp = document.getElementById('onu-search-input');
		if (inp) inp.value = '';
	},

	openDrawer: function(catIdx, focusSearch) {
		var drawer = document.getElementById('onu-drawer');
		var backdrop = document.getElementById('onu-drawer-backdrop');
		var modBtn = document.getElementById('onu-modules-btn');
		if (!drawer || !backdrop) return;

		this.drawerOpen = true;
		this.clearSearch();
		if (typeof catIdx === 'number')
			this.selectCategory(catIdx);
		else
			this.selectCategory(this.activeCatIndex);

		drawer.classList.add('is-open');
		drawer.setAttribute('aria-hidden', 'false');
		backdrop.classList.add('is-open');
		backdrop.setAttribute('aria-hidden', 'false');
		if (modBtn) modBtn.setAttribute('aria-expanded', 'true');

		if (focusSearch) {
			var inp = document.getElementById('onu-search-input');
			if (inp) window.setTimeout(function() { inp.focus(); }, 30);
		}
	},

	closeDrawer: function() {
		var drawer = document.getElementById('onu-drawer');
		var backdrop = document.getElementById('onu-drawer-backdrop');
		var modBtn = document.getElementById('onu-modules-btn');
		if (!drawer || !backdrop) return;

		this.drawerOpen = false;
		drawer.classList.remove('is-open');
		drawer.setAttribute('aria-hidden', 'true');
		backdrop.classList.remove('is-open');
		backdrop.setAttribute('aria-hidden', 'true');
		if (modBtn) modBtn.setAttribute('aria-expanded', 'false');
		document.querySelectorAll('#topmenu .onu-nav-btn').forEach(function(el) {
			el.classList.remove('is-open');
		});
	},

	bindDrawerEvents: function() {
		var self = this;
		var backdrop = document.getElementById('onu-drawer-backdrop');
		var closeBtn = document.getElementById('onu-drawer-close');
		var modBtn = document.getElementById('onu-modules-btn');
		var searchBtn = document.getElementById('onu-search-btn');
		var searchInp = document.getElementById('onu-search-input');

		if (backdrop) backdrop.addEventListener('click', function() { self.closeDrawer(); });
		if (closeBtn) closeBtn.addEventListener('click', function() { self.closeDrawer(); });
		if (modBtn) {
			modBtn.addEventListener('click', function(ev) {
				ev.stopPropagation();
				if (self.drawerOpen) self.closeDrawer();
				else self.openDrawer(self.activeCatIndex, false);
			});
		}
		if (searchBtn) {
			searchBtn.addEventListener('click', function(ev) {
				ev.stopPropagation();
				self.openDrawer(self.activeCatIndex, true);
			});
		}
		if (searchInp) {
			searchInp.addEventListener('input', function() {
				self.renderSearchResults(searchInp.value);
			});
			searchInp.addEventListener('keydown', function(ev) {
				var cards = document.querySelectorAll('#onu-module-grid .onu-module-card');
				if (!cards.length) return;
				if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
					ev.preventDefault();
					cards[self.searchHighlight]?.classList.remove('is-focused');
					self.searchHighlight = (self.searchHighlight + (ev.key === 'ArrowDown' ? 1 : cards.length - 1)) % cards.length;
					cards[self.searchHighlight].classList.add('is-focused');
					cards[self.searchHighlight].scrollIntoView({ block: 'nearest' });
				} else if (ev.key === 'Enter') {
					var target = cards[self.searchHighlight] || cards[0];
					if (target && target.href) window.location.href = target.href;
				}
			});
		}

		document.addEventListener('keydown', function(ev) {
			if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'k') {
				ev.preventDefault();
				if (self.drawerOpen) self.closeDrawer();
				else self.openDrawer(self.activeCatIndex, true);
			} else if (ev.key === 'Escape' && self.drawerOpen) {
				self.closeDrawer();
			}
		});
	},

	renderTabMenu: function(tree, url, level) {
		var container = document.querySelector('#tabmenu');
		var ul = E('ul', { 'class': 'tabs' });
		var children = ui.menu.getChildren(tree);
		var activeNode = null;

		if (!container || children.length === 0)
			return;

		for (var i = 0; i < children.length; i++) {
			var isActive = (L.env.dispatchpath[3 + (level || 0)] === children[i].name);
			var activeClass = isActive ? ' active' : '';
			var className = 'tabmenu-item-%s %s'.format(children[i].name, activeClass);

			ul.appendChild(E('li', { 'class': className }, [
				E('a', { 'href': L.url(url, children[i].name) }, [_(children[i].title)])
			]));

			if (isActive)
				activeNode = children[i];
		}

		container.appendChild(ul);
		container.style.display = '';

		if (activeNode)
			this.renderTabMenu(activeNode, url + '/' + activeNode.name, (level || 0) + 1);
	},

	renderModeMenu: function(tree) {
		var ul = document.querySelector('#modemenu');
		var children = ui.menu.getChildren(tree);
		if (!ul || children.length <= 1) return;

		for (var i = 0; i < children.length; i++) {
			var isActive = (L.env.requestpath.length ? children[i].name === L.env.requestpath[0] : i === 0);
			ul.appendChild(E('li', { 'class': isActive ? 'active' : '' }, [
				E('a', { 'href': L.url(children[i].name) }, [_(children[i].title)])
			]));
		}
		ul.style.display = '';
	}
});
