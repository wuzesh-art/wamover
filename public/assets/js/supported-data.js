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
      ? `Supported ${groups.Y.length} · Partial ${groups.P.length} · Not supported ${groups.N.length}`
      : 'Select one or more items to see what transfers and what to save separately.';
    get('download').hidden = !download;
    results.replaceChildren();
    if (groups.N.length || groups.P.length) {
      results.append(element('p', 'Save a separate copy of anything you need that won’t transfer. Make a note of settings you’ll need to recreate.'));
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
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    for (const item of items) {
      item.label.hidden = (category.value && item.category !== category.value) || !item.keywords.includes(query);
      if (!item.label.hidden) visible++;
    }
    get('match').textContent = visible
      ? `${visible} of ${items.length} shown. Filters keep your selections.`
      : 'No matches. Try another search or category.';
    get('all').disabled = !visible;
    list.scrollTop = 0;
  }

  function loadDirection(changed) {
    const radio = root.querySelector('input[name="direction"]:checked');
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
      const note = cell.querySelector('span')?.textContent || '';
      const label = element('label', name);
      const box = document.createElement('input');
      box.type = 'checkbox';
      box.autocomplete = 'off';
      box.value = row.dataset.item;
      label.prepend(box);
      return {
        label, name, note, category: row.dataset.category, status: cell.dataset.status,
        rating: cell.firstElementChild.textContent,
        keywords: `${name} ${note} ${box.value}`.toLowerCase(),
        get checked() { return box.checked; },
        set checked(value) { box.checked = value; },
      };
    });
    for (const title of new Set(items.map(item => item.category))) category.add(new Option(title, title));
    list.append(...items.map(item => item.label));
    filter();
    render();
  }

  root.querySelectorAll('[name="direction"]').forEach(radio => radio.addEventListener('change', () => loadDirection(true)));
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
  loadDirection(false);
  root.hidden = false;
}

if (typeof document !== 'undefined') start(document.getElementById('support-check'));
