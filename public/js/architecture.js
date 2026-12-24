// Draw the branch points between consecutive groups, even as fonts and labels resize.
for (const map of document.querySelectorAll('.arch-map')) {
  const svg = map.querySelector('svg');
  const groups = [...map.querySelectorAll('ul')];
  const wire = svg.querySelector('.arch-wire');
  const arrows = svg.querySelector('.arch-arrows');
  function redraw() {
    if (!svg.clientWidth) return;
    const bounds = map.getBoundingClientRect();
    let lines = '', heads = '';
    function ports(group, side) {
      // Sequential groups have one entry and one exit. Other nodes run in parallel.
      const nodes = group.classList.contains('arch-sequence')
        ? [side === 'left' ? group.firstElementChild : group.lastElementChild]
        : [...group.children];
      return nodes.map(node => {
        const box = node.getBoundingClientRect();
        return { x: box[side] - bounds.left, y: box.top + box.height / 2 - bounds.top };
      });
    }
    for (let index = 1; index < groups.length; index++) {
      const from = ports(groups[index - 1], 'right');
      const to = ports(groups[index], 'left');
      const split = (from[0].x + to[0].x) / 2;
      const ys = [...from, ...to].map(p => p.y);
      lines += `M${split} ${Math.min(...ys)}V${Math.max(...ys)}`;
      for (const {x,y} of from) lines += `M${x} ${y}H${split}`;
      for (const {x,y} of to) {
        lines += `M${split} ${y}H${x-7}`;
        heads += `M${x-1} ${y}l-8 -4v8Z`;
      }
    }
    wire.setAttribute('d', lines);
    arrows.setAttribute('d', heads);
  }
  const observer = new ResizeObserver(redraw);
  observer.observe(map);
  for (const node of map.querySelectorAll('li')) observer.observe(node);
  redraw();
}
