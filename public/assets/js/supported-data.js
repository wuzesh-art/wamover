// Search only the rows actually present for the current direction.
const aliases = {
  voice: ['voice notes', 'audio messages', 'voice recordings'],
  starred: ['favorites', 'favourites', 'favorite messages', 'favourite messages'],
  calls: ['call logs', 'call records'],
  'calls-in-chat': ['call logs', 'call records', 'chat calls'],
  archived: ['archived conversations', 'archived messages'],
  reactions: ['emoji replies', 'message reactions'],
  'stickers-animated': ['animated stickers', 'gif stickers'],
  gif: ['gif stickers'],
  vcard: ['contact cards', 'shared contacts'],
  'vcard-multi': ['contact cards', 'shared contacts'],
  'pin-mute': ['pinned conversations', 'pinned chats'],
  ticks: ['blue ticks'],
  receipts: ['blue ticks', 'read receipts'],
  disappearing: ['disappearing chats'],
  'video-notes': ['video messages', 'video circles'],
  'albums-hd': ['high quality photos', 'HD photos'],
  quoted: ['message replies', 'quoted messages'],
};

const normalize = text => text.toLowerCase().replace(/[\s\u2010-\u2015-]+/g, ' ').trim();

export function matches(item, query) {
  const term = normalize(query);
  return [item.name, item.note, item.id, ...(aliases[item.id] || [])]
    .some(value => normalize(value).includes(term));
}

export function directionForHash(hash, current, directions) {
  const target = hash.slice(1);
  return directions.includes(target) ? target : current;
}

// Read the static table once per switch. A checkbox represents exactly one row.
export function selection(items) {
  const groups = { N: [], P: [], Y: [] };
  for (const item of items) {
    if (item.checked) groups[item.status].push(item);
  }
  const count = groups.N.length + groups.P.length + groups.Y.length;
  return { groups, count, download: count > 0 && count === groups.Y.length };
}

function start(root) {
  const get = id => root.querySelector('#support-' + id);
  const search = get('search');
  const category = get('category');
  const list = get('items');
  const results = get('list');
  const radios = Array.from(root.querySelectorAll('[name="direction"]'));
  const directions = radios.map(radio => radio.value);
  let current;
  let items = [];

  function element(tag, text) {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
  }

  function render() {
    const { groups, count, download } = selection(items);
    if (count) get('change').textContent = '';
    get('count').textContent = count;
    get('summary').textContent = count
      ? `${count} ${count === 1 ? 'item' : 'items'} selected`
      : 'Select one or more items to see what transfers and what to save separately.';
    root.querySelector('.support-counts').hidden = !count;
    for (const [code, group] of Object.entries(groups)) {
      root.querySelector('#total-' + code).textContent = group.length;
    }
    get('download').hidden = !download;
    results.replaceChildren();
    if (groups.N.length || groups.P.length) {
      results.append(element('p', 'Save important files separately and note any settings you’ll need to recreate. Keep the old phone until you’ve checked the new one.'));
    }
    for (const group of Object.values(groups)) {
      if (!group.length) continue;
      const heading = element('h3', `${group[0].rating} (${group.length})`);
      heading.className = 'wm-h3';
      heading.dataset.status = group[0].status;
      const ul = document.createElement('ul');
      for (const { name, note } of group) {
        const li = element('li', name);
        if (note) li.append(element('span', note));
        ul.append(li);
      }
      results.append(heading, ul);
    }
  }

  function filter() {
    let visible = 0;
    for (const item of items) {
      item.label.hidden = (category.value && item.category !== category.value) || !matches(item, search.value);
      if (!item.label.hidden) visible++;
    }
    get('match').textContent = visible
      ? `${visible} of ${items.length} shown. Filters keep your selections.`
      : 'No matches. Try another search or category.';
    get('all').disabled = !visible;
    list.scrollTop = 0;
  }

  function loadDirection(direction) {
    if (current === direction) return;
    const changed = Boolean(current);
    current = direction;
    const radio = radios.find(option => option.value === direction);
    radio.checked = true;
    const name = radio.parentElement.textContent;
    const table = document.querySelector(`table[data-direction="${radio.value}"]`);
    get('direction').textContent = name;
    get('guide').href = '/' + radio.value;
    get('guide').textContent = `Read the ${name} guide`;
    get('change').textContent = changed ? `Switched to ${name}. Selections and filters cleared.` : '';
    search.value = '';
    category.length = 1;
    list.replaceChildren();
    items = Array.from(table.tBodies[0].rows, row => {
      const name = row.cells[0].textContent;
      const cell = row.cells[1];
      const note = cell.querySelector('.support-note')?.textContent || '';
      const label = element('label', name);
      const box = document.createElement('input');
      box.type = 'checkbox';
      box.autocomplete = 'off';
      box.value = row.dataset.item;
      label.prepend(box);
      return {
        label, name, note, category: row.dataset.category, status: cell.dataset.status,
        rating: cell.querySelector('.support-rating').textContent,
        id: box.value,
        get checked() { return box.checked; },
        set checked(value) { box.checked = value; },
      };
    });
    for (const title of new Set(items.map(item => item.category))) category.add(new Option(title, title));
    list.append(...items.map(item => item.label));
    filter();
    render();
  }

  function syncHash() {
    loadDirection(directionForHash(location.hash, current || directions[0], directions));
  }
  window.addEventListener('hashchange', syncHash);
  radios.forEach(radio => radio.addEventListener('change', () => {
    // Drop a stale table fragment without navigating away from the picker.
    if (directions.includes(location.hash.slice(1))) {
      history.replaceState(history.state, '', location.pathname + location.search);
    }
    loadDirection(radio.value);
  }));
  search.addEventListener('input', filter);
  category.addEventListener('change', filter);
  list.addEventListener('change', render);
  get('all').addEventListener('click', () => {
    for (const item of items) if (!item.label.hidden) item.checked = true;
    render();
  });
  get('clear').addEventListener('click', () => {
    for (const item of items) item.checked = false;
    search.value = category.value = '';
    get('change').textContent = 'Selections and filters cleared.';
    filter();
    render();
  });
  syncHash();
  root.hidden = false;
}

if (typeof document !== 'undefined') start(document.getElementById('support-check'));
