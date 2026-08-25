const state = {
    token: sessionStorage.getItem('adminToken') || '',
    tables: null,
    selectedId: null,
    expandedGroups: new Set(),
    pendingTransfer: null
};

const bySort = (a, b) => (a.sort_order - b.sort_order) || (a.id - b.id);

const DEFAULT_CATEGORY_ICON = 'ti ti-folder';

const CATEGORY_ICONS = [
    { value: 'ti ti-folder', label: '文件夹' },
    { value: 'ti ti-folder-open', label: '打开的文件夹' },
    { value: 'ti ti-star', label: '星标' },
    { value: 'ti ti-home', label: '首页' },
    { value: 'ti ti-bookmark', label: '书签' },
    { value: 'ti ti-bookmarks', label: '书签组' },
    { value: 'ti ti-link', label: '链接' },
    { value: 'ti ti-world', label: '网站' },
    { value: 'ti ti-cloud', label: '云' },
    { value: 'ti ti-device-desktop', label: '电脑' },
    { value: 'ti ti-device-mobile', label: '手机' },
    { value: 'ti ti-device-tv', label: '电视' },
    { value: 'ti ti-device-gamepad-2', label: '游戏' },
    { value: 'ti ti-code', label: '代码' },
    { value: 'ti ti-brand-github', label: 'GitHub' },
    { value: 'ti ti-terminal-2', label: '终端' },
    { value: 'ti ti-database', label: '数据库' },
    { value: 'ti ti-server', label: '服务器' },
    { value: 'ti ti-cpu', label: '处理器' },
    { value: 'ti ti-rocket', label: '启动' },
    { value: 'ti ti-flame', label: '热门' },
    { value: 'ti ti-heart', label: '喜欢' },
    { value: 'ti ti-thumb-up', label: '推荐' },
    { value: 'ti ti-clock', label: '时间' },
    { value: 'ti ti-calendar-event', label: '日程' },
    { value: 'ti ti-map-pin', label: '地点' },
    { value: 'ti ti-map', label: '地图' },
    { value: 'ti ti-compass', label: '指南针' },
    { value: 'ti ti-route', label: '路线' },
    { value: 'ti ti-car', label: '汽车' },
    { value: 'ti ti-bike', label: '骑行' },
    { value: 'ti ti-plane', label: '飞机' },
    { value: 'ti ti-train', label: '火车' },
    { value: 'ti ti-bus', label: '公交' },
    { value: 'ti ti-ship', label: '轮船' },
    { value: 'ti ti-anchor', label: '锚点' },
    { value: 'ti ti-shopping-cart', label: '购物' },
    { value: 'ti ti-credit-card', label: '支付' },
    { value: 'ti ti-wallet', label: '钱包' },
    { value: 'ti ti-coin', label: '金币' },
    { value: 'ti ti-currency-bitcoin', label: '比特币' },
    { value: 'ti ti-music', label: '音乐' },
    { value: 'ti ti-photo', label: '图片' },
    { value: 'ti ti-video', label: '视频' },
    { value: 'ti ti-movie', label: '电影' },
    { value: 'ti ti-player-play', label: '播放' },
    { value: 'ti ti-headphones', label: '耳机' },
    { value: 'ti ti-book', label: '图书' },
    { value: 'ti ti-books', label: '书库' },
    { value: 'ti ti-school', label: '学习' },
    { value: 'ti ti-certificate', label: '认证' },
    { value: 'ti ti-briefcase', label: '工作' },
    { value: 'ti ti-building-store', label: '商店' },
    { value: 'ti ti-building-skyscraper', label: '企业' },
    { value: 'ti ti-plant', label: '植物' },
    { value: 'ti ti-leaf', label: '自然' },
    { value: 'ti ti-sun', label: '太阳' },
    { value: 'ti ti-moon', label: '月亮' },
    { value: 'ti ti-umbrella', label: '雨伞' },
    { value: 'ti ti-snowflake', label: '雪' },
    { value: 'ti ti-shield-check', label: '安全' },
    { value: 'ti ti-lock', label: '锁定' },
    { value: 'ti ti-key', label: '密钥' },
    { value: 'ti ti-fingerprint', label: '指纹' },
    { value: 'ti ti-bell', label: '通知' },
    { value: 'ti ti-tag', label: '标签' },
    { value: 'ti ti-tags', label: '标签组' },
    { value: 'ti ti-palette', label: '配色' },
    { value: 'ti ti-brush', label: '绘画' },
    { value: 'ti ti-pencil', label: '编辑' },
    { value: 'ti ti-eye', label: '查看' },
    { value: 'ti ti-camera', label: '相机' },
    { value: 'ti ti-flask', label: '实验' },
    { value: 'ti ti-dna', label: '基因' },
    { value: 'ti ti-atom-2', label: '原子' },
    { value: 'ti ti-math-function', label: '数学' },
    { value: 'ti ti-chart-bar', label: '柱状图' },
    { value: 'ti ti-chart-line', label: '折线图' },
    { value: 'ti ti-chart-pie', label: '饼图' },
    { value: 'ti ti-dashboard', label: '面板' },
    { value: 'ti ti-layout-grid', label: '网格' },
    { value: 'ti ti-stack-2', label: '图层' },
    { value: 'ti ti-archive', label: '归档' },
    { value: 'ti ti-box', label: '盒子' },
    { value: 'ti ti-box-multiple', label: '多个盒子' },
    { value: 'ti ti-tools', label: '工具' },
    { value: 'ti ti-settings', label: '设置' },
    { value: 'ti ti-user', label: '用户' },
    { value: 'ti ti-users', label: '用户组' },
    { value: 'ti ti-mail', label: '邮件' },
    { value: 'ti ti-message-circle', label: '消息' },
    { value: 'ti ti-news', label: '资讯' },
    { value: 'ti ti-article', label: '文章' },
    { value: 'ti ti-file-text', label: '文本文件' },
    { value: 'ti ti-file-code', label: '代码文件' },
    { value: 'ti ti-search', label: '搜索' },
    { value: 'ti ti-tool', label: '单个工具' }
];

const $ = (selector) => document.querySelector(selector);

function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (char) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[char]));
}

function normalizeBookmarkUrl(value) {
    const text = String(value ?? '').trim();
    if (!text) return '';
    try {
        const url = new URL(text);
        if (url.protocol === 'http:' || url.protocol === 'https:') {
            if (!url.pathname.endsWith('/')) url.pathname += '/';
            return url.toString();
        }
    } catch {
        return text;
    }
    return text;
}

function toast(message, type = 'ok') {
    const el = $('#toast');
    el.textContent = message;
    el.className = `toast ${type}`;
    el.hidden = false;
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
        el.hidden = true;
    }, 2600);
}

function showLogin(message = '') {
    $('#login-view').hidden = false;
    $('#admin-view').hidden = true;
    $('#logout-btn').hidden = true;
    $('#conn-status').textContent = '';
    const errorBox = $('#login-error');
    if (message) {
        errorBox.textContent = message;
        errorBox.hidden = false;
    } else {
        errorBox.textContent = '';
        errorBox.hidden = true;
    }
}

function showAdmin() {
    $('#login-view').hidden = true;
    $('#admin-view').hidden = false;
    $('#logout-btn').hidden = false;
    $('#conn-status').textContent = '已连接';
}

function logout() {
    state.token = '';
    state.tables = null;
    state.selectedId = null;
    sessionStorage.removeItem('adminToken');
    showLogin();
}

async function api(path, options = {}) {
    const headers = { 'Content-Type': 'application/json' };
    if (state.token) headers.Authorization = `Bearer ${state.token}`;
    const response = await fetch(path, { ...options, headers });
    let body = null;
    try {
        body = await response.json();
    } catch {
        body = null;
    }
    if (response.status === 401) {
        logout();
        throw new Error((body && body.error) || '登录已过期，请重新登录');
    }
    if (!response.ok) {
        throw new Error((body && body.error) || `请求失败 (${response.status})`);
    }
    return body;
}

async function loadTables() {
    const tables = await api('api/admin/data');
    state.tables = {
        categories: tables.categories || [],
        bookmarks: tables.bookmarks || [],
        searchGroups: tables.searchGroups || [],
        searchItems: tables.searchItems || []
    };
    render();
}

function findCategory(id) {
    return (state.tables && state.tables.categories.find((item) => item.id === id)) || null;
}

function findBookmark(id) {
    return (state.tables && state.tables.bookmarks.find((item) => item.id === id)) || null;
}

function findGroup(id) {
    return (state.tables && state.tables.searchGroups.find((item) => item.id === id)) || null;
}

function findItem(id) {
    return (state.tables && state.tables.searchItems.find((item) => item.id === id)) || null;
}

function iconButton(action, id, icon, title, direction = '') {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'icon-btn';
    button.title = title;
    button.dataset.action = action;
    button.dataset.id = String(id);
    if (direction) button.dataset.direction = direction;
    button.innerHTML = `<i class="${icon}"></i>`;
    return button;
}

function categoryPath(category) {
    const names = [category.title];
    let parent = findCategory(category.parent_id);
    while (parent) {
        names.unshift(parent.title);
        parent = findCategory(parent.parent_id);
    }
    return names.join(' / ');
}

function iconLabel(iconClass) {
    return (CATEGORY_ICONS.find((item) => item.value === iconClass) || { label: iconClass }).label;
}

function renderIconPicker(filter = '') {
    const hiddenInput = $('#category-icon');
    const picker = $('#category-icon-picker');
    if (!hiddenInput || !picker) return;

    const current = hiddenInput.value || DEFAULT_CATEGORY_ICON;
    const query = filter.trim().toLowerCase();
    const source = [...CATEGORY_ICONS];
    if (!source.some((item) => item.value === current)) {
        source.unshift({ value: current, label: '当前图标（旧数据）' });
    }

    const options = source.filter((item) => !query
        || item.label.toLowerCase().includes(query)
        || item.value.toLowerCase().includes(query));
    picker.innerHTML = options.map((item) => `
        <button class="icon-option${item.value === current ? ' selected' : ''}" data-action="select-icon"
            data-icon="${escapeHtml(item.value)}" title="${escapeHtml(item.value)}"
            aria-selected="${item.value === current}" type="button">
            <i class="${escapeHtml(item.value)}"></i>
            <span>${escapeHtml(item.label)}</span>
        </button>
    `).join('');
}

function selectCategoryIcon(iconClass) {
    const hiddenInput = $('#category-icon');
    const preview = $('#category-icon-preview');
    const name = $('#category-icon-name');
    if (!hiddenInput) return;

    hiddenInput.value = iconClass;
    preview.className = iconClass;
    name.textContent = iconLabel(iconClass);
    renderIconPicker($('#icon-search').value);
}

function iconPickerHtml(category) {
    const current = category.icon || DEFAULT_CATEGORY_ICON;
    return `
        <input id="category-icon" type="hidden" value="${escapeHtml(current)}">
        <div class="icon-current">
            <i id="category-icon-preview" class="${escapeHtml(current)}"></i>
            <div>
                <strong>当前图标</strong>
                <span id="category-icon-name">${escapeHtml(iconLabel(current))}</span>
            </div>
        </div>
        <label class="visually-hidden" for="icon-search">搜索图标</label>
        <input id="icon-search" placeholder="搜索图标，如：首页、代码、购物" autocomplete="off">
        <div id="category-icon-picker" class="icon-picker" role="listbox" aria-label="选择分类图标"></div>
    `;
}

function bookmarkTransferTargets(currentId) {
    const targets = [];
    const walk = (parentId) => {
        state.tables.categories
            .filter((category) => category.parent_id === parentId)
            .sort(bySort)
            .forEach((category) => {
                const isProtected = ['search', 'about'].includes(category.slug);
                if (category.id !== currentId && !isProtected) targets.push(category);
                if (!isProtected) walk(category.id);
            });
    };

    walk(null);
    return targets;
}

function bookmarkCheckTooltip(bookmark) {
    if (!bookmark.last_checked_at) return '尚未检测';
    const time = new Date(bookmark.last_checked_at).toLocaleString('zh-CN', { hour12: false });
    const status = bookmark.check_status === 'ok' ? '可访问' : '无法访问';
    return `${status}\n最近检测：${time}\n连续失败：${Number(bookmark.failure_streak || 0)} 次`;
}

function openBookmarkTransfer(id, mode) {
    const modal = $('#bookmark-transfer-modal');
    const select = $('#transfer-category');
    const confirmButton = $('#transfer-confirm');
    const bookmark = findBookmark(id);
    if (!bookmark) return;

    const targets = bookmarkTransferTargets(bookmark.category_id);
    if (!targets.length) {
        toast('没有可用的目标分类', 'error');
        return;
    }

    state.pendingTransfer = { id, mode };
    select.innerHTML = targets.map((category) => `
        <option value="${category.id}">${escapeHtml(categoryPath(category))}</option>
    `).join('');
    $('#transfer-title').textContent = mode === 'cut' ? '剪切到其他分类' : '复制到其他分类';
    $('#transfer-summary').textContent = `${bookmark.title} · ${bookmark.url}`;
    confirmButton.textContent = mode === 'cut' ? '剪切' : '复制';
    modal.hidden = false;
    select.focus();
}

function closeBookmarkTransfer() {
    const modal = $('#bookmark-transfer-modal');
    state.pendingTransfer = null;
    modal.hidden = true;
}

function render() {
    renderTree();
    renderDetail();
}

function renderTree() {
    const container = $('#category-tree');
    container.innerHTML = '';
    const topCategories = state.tables.categories
        .filter((item) => item.parent_id === null || item.parent_id === undefined)
        .sort(bySort);
    topCategories.forEach((category) => container.appendChild(renderTreeItem(category)));
}

function renderTreeItem(category) {
    const wrapper = document.createElement('div');
    wrapper.className = 'tree-item';

    const row = document.createElement('div');
    const selected = findCategory(state.selectedId);
    const isActive = state.selectedId === category.id || (selected && selected.parent_id === category.id);
    row.className = `tree-row${isActive ? ' selected' : ''}`;

    const label = document.createElement('button');
    label.type = 'button';
    label.className = 'tree-label';
    label.dataset.action = 'select-category';
    label.dataset.id = String(category.id);
    label.innerHTML = `<i class="${escapeHtml(category.icon || 'ti ti-folder')}"></i>`;
    label.appendChild(document.createTextNode(category.title));
    row.appendChild(label);

    wrapper.appendChild(row);
    return wrapper;
}

function renderDetail() {
    const detail = $('#category-detail');
    if (!state.selectedId) {
        detail.innerHTML = '<div class="empty-state"><i class="ti ti-folder-open"></i><p>请选择一个分类</p><button class="btn primary" data-action="create-top-category" type="button"><i class="ti ti-plus"></i> 新增顶层分类</button></div>';
        return;
    }

    const category = findCategory(state.selectedId);
    if (!category) {
        detail.innerHTML = '<div class="empty-state"><p>分类不存在</p></div>';
        return;
    }

    const isSearch = category.slug === 'search';
    const isAbout = category.slug === 'about';
    const isProtected = isSearch || isAbout;
    const children = state.tables.categories
        .filter((item) => item.parent_id === category.id)
        .sort(bySort);
    const bookmarks = state.tables.bookmarks
        .filter((item) => item.category_id === category.id)
        .sort(bySort);
    const groups = state.tables.searchGroups
        .filter((item) => item.category_id === category.id)
        .sort(bySort);

    const slugReadonly = isProtected;
    const slugInput = `<input id="category-slug" value="${escapeHtml(category.slug || '')}" ${slugReadonly ? 'disabled' : ''} placeholder="顶层节点 ID（可留空）">`;

    const backHtml = category.parent_id
        ? `<button class="btn" data-action="select-category" data-id="${category.parent_id}" type="button"><i class="ti ti-arrow-left"></i> 返回上级</button>`
        : '';

    const actionsHtml = `
        <button class="btn" data-action="move-category" data-id="${category.id}" data-direction="up" type="button"><i class="ti ti-arrow-up"></i> 上移</button>
        <button class="btn" data-action="move-category" data-id="${category.id}" data-direction="down" type="button"><i class="ti ti-arrow-down"></i> 下移</button>
        ${isProtected ? '' : `<button class="btn danger" data-action="delete-category" data-id="${category.id}" type="button"><i class="ti ti-trash"></i> 删除</button>`}
    `;

    const childrenHtml = isProtected
        ? ''
        : `
        <div class="list-panel child-section">
            <div class="list-head">
                <h3>子分类 (${children.length})</h3>
                <button class="btn small" data-action="add-child" data-id="${category.id}" type="button"><i class="ti ti-plus"></i> 新增子分类</button>
            </div>
            ${children.length > 0
                ? `<div class="child-list">
                    ${children.map((child) => `
                        <div class="child-row">
                            <button class="child-open" data-action="select-category" data-id="${child.id}" type="button">${escapeHtml(child.title)}</button>
                            <button class="btn small" data-action="rename-category" data-id="${child.id}" type="button"><i class="ti ti-edit"></i> 重命名</button>
                            <button class="icon-btn" data-action="move-category" data-id="${child.id}" data-direction="up" title="上移" type="button"><i class="ti ti-arrow-up"></i></button>
                            <button class="icon-btn" data-action="move-category" data-id="${child.id}" data-direction="down" title="下移" type="button"><i class="ti ti-arrow-down"></i></button>
                            <button class="btn small danger" data-action="delete-category" data-id="${child.id}" type="button">删除</button>
                        </div>`).join('')}
                </div>`
                : '<p class="muted">暂无子分类</p>'}
        </div>`;

    const bookmarksHtml = (!isSearch && !isAbout && children.length === 0)
        ? bookmarksEditorHtml(bookmarks, category.id)
        : '';
    const searchHtml = isSearch ? searchEditorHtml(groups) : '';
    const aboutHtml = isAbout
        ? '<p class="muted">此分类仅作为“关于本站”锚点，不包含书签或搜索配置。</p>'
        : '';

    detail.innerHTML = `
        <div class="detail-head">
            <div>
                <h2>${escapeHtml(category.title)}</h2>
                <span class="muted">分类 ID: ${category.id}</span>
            </div>
            <div class="detail-actions">
                ${backHtml}
                ${actionsHtml}
                <button class="btn" data-action="create-top-category" type="button"><i class="ti ti-plus"></i> 新增顶层分类</button>
            </div>
        </div>
        <div class="category-info">
            <div class="form-grid">
                <div class="field"><label>标题</label><input id="category-title" value="${escapeHtml(category.title)}"></div>
                <div class="field"><label>slug</label>${slugInput}</div>
                <div class="field icon-field"><label>图标</label>${iconPickerHtml(category)}</div>
            </div>
            <div><button class="btn primary" data-action="save-category" type="button"><i class="ti ti-device-floppy"></i> 保存分类信息</button></div>
        </div>
        ${childrenHtml}
        ${searchHtml}
        ${bookmarksHtml}
        ${aboutHtml}
    `;
    renderIconPicker();
}

function bookmarksEditorHtml(bookmarks, categoryId) {
    const items = bookmarks.map((bookmark) => {
        const statusClass = bookmark.check_status === 'ok'
            ? ' check-ok'
            : (bookmark.last_checked_at ? ' check-error' : '');
        return `
        <div class="item-grid">
            <div class="item-sort" aria-label="调整书签顺序">
                <button class="icon-btn" data-action="move-bookmark" data-id="${bookmark.id}" data-direction="up" title="上移" aria-label="上移" type="button"><i class="ti ti-chevron-up"></i></button>
                <button class="icon-btn" data-action="move-bookmark" data-id="${bookmark.id}" data-direction="down" title="下移" aria-label="下移" type="button"><i class="ti ti-chevron-down"></i></button>
            </div>
            <input class="bm-title${statusClass}" data-id="${bookmark.id}" value="${escapeHtml(bookmark.title)}" title="${escapeHtml(bookmarkCheckTooltip(bookmark))}">
            <input class="bm-url" data-id="${bookmark.id}" value="${escapeHtml(bookmark.url)}">
            <textarea class="bm-desc" data-id="${bookmark.id}">${escapeHtml(bookmark.description || '')}</textarea>
            <div class="item-actions">
                <button class="btn small" data-action="save-bookmark" data-id="${bookmark.id}" type="button"><i class="ti ti-device-floppy"></i> 保存</button>
                <button class="icon-btn" data-action="cut-bookmark" data-id="${bookmark.id}" title="剪切到其他分类" aria-label="剪切到其他分类" type="button"><i class="ti ti-scissors"></i></button>
                <button class="icon-btn" data-action="copy-bookmark" data-id="${bookmark.id}" title="复制到其他分类" aria-label="复制到其他分类" type="button"><i class="ti ti-copy"></i></button>
                <button class="btn small danger" data-action="delete-bookmark" data-id="${bookmark.id}" type="button"><i class="ti ti-trash"></i> 删除</button>
            </div>
        </div>`;
    }).join('');

    const addForm = `
        <div class="add-form">
            <div class="form-grid">
                <div class="field"><label>新增书签标题</label><input id="new-bm-title" placeholder="标题"></div>
                <div class="field span-2"><label>URL</label><div class="input-action"><input id="new-bm-url" placeholder="https://..."><button class="btn small" data-action="fetch-bookmark-meta" type="button"><i class="ti ti-sparkles"></i> 获取信息</button></div></div>
                <div class="field span-3"><label>描述</label><input id="new-bm-desc" placeholder="描述（可留空）"></div>
            </div>
            <div class="actions"><button class="btn primary" data-action="create-bookmark" type="button"><i class="ti ti-plus"></i> 添加书签</button></div>
        </div>`;

    return `
        <div class="list-panel">
            <div class="list-head">
                <h3>书签 (${bookmarks.length})</h3>
                <button class="btn small" data-action="check-bookmarks" data-category-id="${categoryId}" type="button"><i class="ti ti-access-point"></i> 检测本分类书签</button>
            </div>
            ${items || '<p class="muted">暂无书签</p>'}
            ${addForm}
        </div>`;
}

function searchEditorHtml(groups) {
    const groupHtml = groups.map((group) => {
        const expanded = state.expandedGroups.has(group.id);
        const items = state.tables.searchItems
            .filter((item) => item.group_id === group.id)
            .sort(bySort);
        const itemRows = items.map((item) => `
            <div class="search-item-grid">
                <input class="si-id" data-id="${item.id}" value="${escapeHtml(item.item_id)}" placeholder="item_id">
                <input class="si-name" data-id="${item.id}" value="${escapeHtml(item.name)}" placeholder="名称">
                <input class="si-url" data-id="${item.id}" value="${escapeHtml(item.url)}" placeholder="搜索 URL">
                <input class="si-ph" data-id="${item.id}" value="${escapeHtml(item.placeholder || '')}" placeholder="占位符">
                <button class="btn small" data-action="save-item" data-id="${item.id}" type="button">保存</button>
                <button class="icon-btn" data-action="move-item" data-id="${item.id}" data-direction="up" title="上移" type="button">↑</button>
                <button class="icon-btn" data-action="move-item" data-id="${item.id}" data-direction="down" title="下移" type="button">↓</button>
                <button class="btn small danger" data-action="delete-item" data-id="${item.id}" type="button">删除</button>
            </div>`).join('');

        const addItem = expanded ? `
            <div class="add-form">
                <div class="form-grid">
                    <div class="field"><label>item_id</label><input id="new-item-id" placeholder="type-xxx"></div>
                    <div class="field"><label>名称</label><input id="new-item-name" placeholder="百度"></div>
                    <div class="field span-2"><label>URL</label><input id="new-item-url" placeholder="https://..."></div>
                    <div class="field span-3"><label>占位符</label><input id="new-item-ph" placeholder="可留空"></div>
                </div>
                <div class="actions"><button class="btn primary" data-action="create-item" data-group="${group.id}" type="button"><i class="ti ti-plus"></i> 添加搜索项</button></div>
            </div>` : '';

        return `
            <div class="group-item">
                <div class="group-head">
                    <button class="icon-btn" data-action="toggle-group" data-id="${group.id}" title="${expanded ? '收起' : '展开'}" type="button">${expanded ? '▾' : '▸'}</button>
                    <input class="grp-name" data-id="${group.id}" value="${escapeHtml(group.group_name)}" placeholder="分组名称">
                    <button class="btn small" data-action="save-group" data-id="${group.id}" type="button">保存</button>
                    <button class="icon-btn" data-action="move-group" data-id="${group.id}" data-direction="up" title="上移" type="button">↑</button>
                    <button class="icon-btn" data-action="move-group" data-id="${group.id}" data-direction="down" title="下移" type="button">↓</button>
                    <button class="btn small danger" data-action="delete-group" data-id="${group.id}" type="button">删除</button>
                </div>
                ${expanded ? `<div class="group-items">${itemRows || '<p class="muted">暂无搜索项</p>'}${addItem}</div>` : ''}
            </div>`;
    }).join('');

    const addGroup = `
        <div class="add-form">
            <div class="field"><label>新增搜索分组</label><input id="new-group-name" placeholder="分组名称"></div>
            <div class="actions"><button class="btn primary" data-action="create-group" type="button"><i class="ti ti-plus"></i> 添加分组</button></div>
        </div>`;

    return `
        <div class="list-panel">
            <div class="list-head"><h3>搜索配置 (${groups.length})</h3></div>
            ${groupHtml || '<p class="muted">暂无搜索分组</p>'}
            ${addGroup}
        </div>`;
}

async function reload() {
    await loadTables();
}

async function selectCategory(id) {
    state.selectedId = id;
    render();
}

async function createTopCategory() {
    const title = prompt('输入顶层分类标题');
    if (!title || !title.trim()) return;
    const slug = prompt('输入 slug（节点 ID，可留空）', '');
    await api('api/admin/categories', {
        method: 'POST',
        body: JSON.stringify({ title: title.trim(), slug: slug.trim() || null })
    });
    toast('顶层分类已创建');
    await reload();
}

async function addChildCategory(parentId) {
    const parent = findCategory(parentId);
    if (!parent) return;
    const title = prompt(`在“${parent.title}”下新增子分类，输入标题`);
    if (!title || !title.trim()) return;
    await api('api/admin/categories', {
        method: 'POST',
        body: JSON.stringify({ parentId, title: title.trim() })
    });
    toast('子分类已创建');
    await reload();
}

async function renameCategory(id) {
    const category = findCategory(id);
    if (!category) return;
    const title = prompt('输入新的分类标题', category.title);
    if (!title || !title.trim() || title.trim() === category.title) return;
    await api(`api/admin/categories/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ title: title.trim() })
    });
    toast('分类已重命名');
    await reload();
}

async function deleteCategory(id) {
    const category = findCategory(id);
    if (!category) return;
    if (!confirm(`确认删除“${category.title}”？其子分类和书签也会一并删除。`)) return;
    await api(`api/admin/categories/${id}`, { method: 'DELETE' });
    if (state.selectedId === id) state.selectedId = null;
    toast('分类已删除');
    await reload();
}

async function moveCategory(id, direction) {
    await api(`api/admin/categories/${id}/move`, {
        method: 'POST',
        body: JSON.stringify({ direction })
    });
    await reload();
}

async function saveCategory() {
    const id = state.selectedId;
    const category = findCategory(id);
    if (!category) return;
    const title = $('#category-title').value.trim();
    const icon = $('#category-icon').value.trim();
    const slugInput = $('#category-slug');
    const slug = slugInput.disabled ? category.slug : (slugInput.value.trim() || null);
    if (!title) {
        toast('分类标题不能为空', 'error');
        return;
    }
    if (!isSafeIconClass(icon)) {
        toast('图标数据无效', 'error');
        return;
    }
    await api(`api/admin/categories/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ title, icon, slug })
    });
    toast('分类信息已保存');
    await reload();
}

async function createBookmark() {
    const title = $('#new-bm-title').value.trim();
    const url = normalizeBookmarkUrl($('#new-bm-url').value);
    const description = $('#new-bm-desc').value.trim();
    $('#new-bm-url').value = url;
    if (!title || !url) {
        toast('标题和 URL 不能为空', 'error');
        return;
    }
    await api('api/admin/bookmarks', {
        method: 'POST',
        body: JSON.stringify({ categoryId: state.selectedId, title, url, description })
    });
    toast('书签已添加');
    await reload();
}

function isSafeIconClass(value) {
    return /^[a-z0-9][a-z0-9 -]*$/i.test(value);
}

async function fetchBookmarkMeta() {
    const urlInput = $('#new-bm-url');
    const titleInput = $('#new-bm-title');
    const descriptionInput = $('#new-bm-desc');
    const url = normalizeBookmarkUrl(urlInput.value);
    urlInput.value = url;
    if (!url) {
        toast('请先输入 URL', 'error');
        urlInput.focus();
        return;
    }

    const button = document.querySelector('[data-action="fetch-bookmark-meta"]');
    button.disabled = true;
    button.classList.add('loading');
    const originalLabel = button.innerHTML;
    button.innerHTML = '<i class="ti ti-loader-2"></i> 获取中';
    try {
        const result = await api('api/admin/bookmark-meta', {
            method: 'POST',
            body: JSON.stringify({ url })
        });
        const filled = [];
        if (result.title && !titleInput.value.trim()) {
            titleInput.value = result.title;
            filled.push('标题');
        }
        if (result.description && !descriptionInput.value.trim()) {
            descriptionInput.value = result.description;
            filled.push('描述');
        }
        if (result.url) urlInput.value = normalizeBookmarkUrl(result.url);
        toast(filled.length ? '已填充' + filled.join('和') : '网页信息已获取，已有内容未覆盖');
    } finally {
        button.disabled = false;
        button.classList.remove('loading');
        button.innerHTML = originalLabel;
    }
}

async function checkBookmarks() {
    const button = document.querySelector('[data-action="check-bookmarks"]');
    if (!button || button.disabled) return;
    const originalLabel = button.innerHTML;
    button.disabled = true;
    button.innerHTML = '<i class="ti ti-loader-2"></i> 检测中';
    try {
        const categoryId = Number(button.dataset.categoryId);
        const result = await api('api/bookmark-check', {
            method: 'POST',
            body: JSON.stringify({ categoryId })
        });
        if (result.skipped) {
            toast('已有检测任务在进行中');
        } else if (result.checked) {
            toast(`检测完成：${result.accessible} 个可访问，${result.failed} 个失败`);
        } else {
            toast('本分类暂无书签');
        }
        await reload();
    } finally {
        button.disabled = false;
        button.innerHTML = originalLabel;
    }
}

async function saveBookmark(id) {
    const bookmark = findBookmark(id);
    if (!bookmark) return;
    const title = $(`.bm-title[data-id="${id}"]`).value.trim();
    const urlInput = document.querySelector('.bm-url[data-id="' + id + '"]');
    const url = normalizeBookmarkUrl(urlInput.value);
    const description = document.querySelector('.bm-desc[data-id="' + id + '"]').value.trim();
    urlInput.value = url;
    if (!title || !url) {
        toast('标题和 URL 不能为空', 'error');
        return;
    }
    await api(`api/admin/bookmarks/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ title, url, description })
    });
    toast('书签已保存');
    await reload();
}

async function deleteBookmark(id) {
    const bookmark = findBookmark(id);
    if (!bookmark) return;
    if (!confirm(`确认删除书签“${bookmark.title}”？`)) return;
    await api(`api/admin/bookmarks/${id}`, { method: 'DELETE' });
    toast('书签已删除');
    await reload();
}

async function transferBookmark(mode, categoryId) {
    const pending = state.pendingTransfer;
    if (!pending) return;
    const bookmark = findBookmark(pending.id);
    if (!bookmark) return;

    const titleInput = document.querySelector(`.bm-title[data-id="${pending.id}"]`);
    const urlInput = document.querySelector(`.bm-url[data-id="${pending.id}"]`);
    const descriptionInput = document.querySelector(`.bm-desc[data-id="${pending.id}"]`);
    const title = (titleInput ? titleInput.value : bookmark.title).trim();
    const url = normalizeBookmarkUrl(urlInput ? urlInput.value : bookmark.url);
    const description = descriptionInput ? descriptionInput.value.trim() : bookmark.description;
    if (!title || !url) {
        toast('标题和 URL 不能为空', 'error');
        return;
    }

    if (urlInput) urlInput.value = url;
    const targetCategory = findCategory(categoryId);
    if (!targetCategory) {
        toast('目标分类不存在', 'error');
        return;
    }

    if (mode === 'copy') {
        await api('api/admin/bookmarks', {
            method: 'POST',
            body: JSON.stringify({ categoryId, title, url, description })
        });
        toast(`已复制到“${targetCategory.title}”`);
    } else {
        await api(`api/admin/bookmarks/${pending.id}`, {
            method: 'PATCH',
            body: JSON.stringify({ categoryId, title, url, description })
        });
        toast(`已剪切到“${targetCategory.title}”`);
    }

    closeBookmarkTransfer();
    await reload();
}

async function moveBookmark(id, direction) {
    await api(`api/admin/bookmarks/${id}/move`, {
        method: 'POST',
        body: JSON.stringify({ direction })
    });
    await reload();
}

async function createGroup() {
    const groupName = $('#new-group-name').value.trim();
    if (!groupName) {
        toast('分组名称不能为空', 'error');
        return;
    }
    await api('api/admin/search-groups', {
        method: 'POST',
        body: JSON.stringify({ categoryId: state.selectedId, groupName })
    });
    toast('搜索分组已添加');
    await reload();
}

async function saveGroup(id) {
    const group = findGroup(id);
    if (!group) return;
    const groupName = $(`.grp-name[data-id="${id}"]`).value.trim();
    if (!groupName) {
        toast('分组名称不能为空', 'error');
        return;
    }
    await api(`api/admin/search-groups/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ groupName })
    });
    toast('搜索分组已保存');
    await reload();
}

async function deleteGroup(id) {
    const group = findGroup(id);
    if (!group) return;
    if (!confirm(`确认删除搜索分组“${group.group_name}”？组内搜索项会一并删除。`)) return;
    await api(`api/admin/search-groups/${id}`, { method: 'DELETE' });
    state.expandedGroups.delete(id);
    toast('搜索分组已删除');
    await reload();
}

async function moveGroup(id, direction) {
    await api(`api/admin/search-groups/${id}/move`, {
        method: 'POST',
        body: JSON.stringify({ direction })
    });
    await reload();
}

function toggleGroup(id) {
    if (state.expandedGroups.has(id)) {
        state.expandedGroups.delete(id);
    } else {
        state.expandedGroups.add(id);
    }
    renderDetail();
}

async function createItem(groupId) {
    const itemId = $('#new-item-id').value.trim();
    const name = $('#new-item-name').value.trim();
    const url = $('#new-item-url').value.trim();
    const placeholder = $('#new-item-ph').value.trim();
    if (!itemId || !name || !url) {
        toast('item_id、名称和 URL 不能为空', 'error');
        return;
    }
    await api('api/admin/search-items', {
        method: 'POST',
        body: JSON.stringify({ groupId, itemId, name, url, placeholder })
    });
    toast('搜索项已添加');
    await reload();
}

async function saveItem(id) {
    const item = findItem(id);
    if (!item) return;
    const itemId = $(`.si-id[data-id="${id}"]`).value.trim();
    const name = $(`.si-name[data-id="${id}"]`).value.trim();
    const url = $(`.si-url[data-id="${id}"]`).value.trim();
    const placeholder = $(`.si-ph[data-id="${id}"]`).value.trim();
    if (!itemId || !name || !url) {
        toast('item_id、名称和 URL 不能为空', 'error');
        return;
    }
    await api(`api/admin/search-items/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ itemId, name, url, placeholder })
    });
    toast('搜索项已保存');
    await reload();
}

async function deleteItem(id) {
    const item = findItem(id);
    if (!item) return;
    if (!confirm(`确认删除搜索项“${item.name}”？`)) return;
    await api(`api/admin/search-items/${id}`, { method: 'DELETE' });
    toast('搜索项已删除');
    await reload();
}

async function moveItem(id, direction) {
    await api(`api/admin/search-items/${id}/move`, {
        method: 'POST',
        body: JSON.stringify({ direction })
    });
    await reload();
}

async function handleAction(action, id, dataset) {
    switch (action) {
        case 'select-category':
            await selectCategory(id);
            break;
        case 'add-child':
            await addChildCategory(id);
            break;
        case 'rename-category':
            await renameCategory(id);
            break;
        case 'delete-category':
            await deleteCategory(id);
            break;
        case 'move-category':
            await moveCategory(id, dataset.direction);
            break;
        case 'create-top-category':
            await createTopCategory();
            break;
        case 'save-category':
            await saveCategory();
            break;
        case 'select-icon':
            selectCategoryIcon(dataset.icon);
            break;
        case 'create-bookmark':
            await createBookmark();
            break;
        case 'fetch-bookmark-meta':
            await fetchBookmarkMeta();
            break;
        case 'check-bookmarks':
            await checkBookmarks();
            break;
        case 'save-bookmark':
            await saveBookmark(id);
            break;
        case 'delete-bookmark':
            await deleteBookmark(id);
            break;
        case 'cut-bookmark':
            openBookmarkTransfer(id, 'cut');
            break;
        case 'copy-bookmark':
            openBookmarkTransfer(id, 'copy');
            break;
        case 'move-bookmark':
            await moveBookmark(id, dataset.direction);
            break;
        case 'create-group':
            await createGroup();
            break;
        case 'save-group':
            await saveGroup(id);
            break;
        case 'delete-group':
            await deleteGroup(id);
            break;
        case 'move-group':
            await moveGroup(id, dataset.direction);
            break;
        case 'toggle-group':
            toggleGroup(id);
            break;
        case 'create-item':
            await createItem(Number(dataset.group));
            break;
        case 'save-item':
            await saveItem(id);
            break;
        case 'delete-item':
            await deleteItem(id);
            break;
        case 'move-item':
            await moveItem(id, dataset.direction);
            break;
        default:
            break;
    }
}

document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const { action, id, direction } = button.dataset;
    handleAction(action, Number(id), { direction, group: button.dataset.group, icon: button.dataset.icon }).catch((error) => {
        toast(error.message || '操作失败', 'error');
    });
});

document.addEventListener('input', (event) => {
    if (event.target.matches('#icon-search')) {
        renderIconPicker(event.target.value);
    }
});

$('#transfer-cancel').addEventListener('click', closeBookmarkTransfer);

$('#transfer-confirm').addEventListener('click', async () => {
    const button = $('#transfer-confirm');
    if (!state.pendingTransfer || button.disabled) return;
    const categoryId = Number($('#transfer-category').value);
    button.disabled = true;
    try {
        await transferBookmark(state.pendingTransfer.mode, categoryId);
    } catch (error) {
        toast(error.message || '操作失败', 'error');
    } finally {
        button.disabled = false;
    }
});

$('#bookmark-transfer-modal').addEventListener('click', (event) => {
    if (event.target === event.currentTarget) closeBookmarkTransfer();
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !$('#bookmark-transfer-modal').hidden) {
        closeBookmarkTransfer();
    }
});

document.addEventListener('focusout', (event) => {
    if (event.target.matches('#new-bm-url, .bm-url')) {
        event.target.value = normalizeBookmarkUrl(event.target.value);
    }
});


$('#logout-btn').addEventListener('click', logout);

$('#login-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const token = $('#login-token').value.trim();
    if (!token) return;
    state.token = token;
    api('api/admin/check')
        .then(() => {
            sessionStorage.setItem('adminToken', token);
            return enterAdmin();
        })
        .catch((error) => {
            state.token = sessionStorage.getItem('adminToken') || '';
            const errorBox = $('#login-error');
            errorBox.textContent = error.message || '登录失败';
            errorBox.hidden = false;
        });
});

async function enterAdmin() {
    await loadTables();
    showAdmin();
}

async function init() {
    if (!state.token) {
        showLogin();
        return;
    }
    try {
        await api('api/admin/check');
        await enterAdmin();
    } catch (error) {
        if (error.message === 'ADMIN_TOKEN 未配置') {
            showLogin('服务端尚未配置 ADMIN_TOKEN，请先在 Cloudflare Pages 环境变量中设置。');
        } else {
            logout();
        }
    }
}

init();
