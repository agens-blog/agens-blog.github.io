/**
 * Copies each GFM footnote next to its reference as a `<span class="sidenote">`.
 *
 * On wide screens CSS floats the sidenotes into the right margin and hides the
 * footnote list at the end of the post; on narrow screens it does the opposite.
 * Both copies stay in the HTML, so nothing is lost if CSS fails to load.
 */

const isElement = (node, tag) => node?.type === 'element' && (!tag || node.tagName === tag);

function walk(node, visit, parent = null) {
	visit(node, parent);
	if (node.children) for (const child of node.children) walk(child, visit, node);
}

function stripBackrefs(node) {
	if (!node.children) return node;
	node.children = node.children
		.filter((c) => !(isElement(c, 'a') && c.properties?.dataFootnoteBackref !== undefined))
		.map(stripBackrefs);
	return node;
}

// Block content can't live inside a <p>, so each footnote paragraph becomes a block-styled span.
function toInline(children) {
	return children
		.filter((c) => !(c.type === 'text' && !c.value.trim()))
		.map((c) =>
			isElement(c, 'p')
				? { type: 'element', tagName: 'span', properties: { className: ['sidenote-p'] }, children: c.children }
				: c,
		);
}

export default function rehypeSidenotes() {
	return (tree) => {
		const notes = new Map();
		walk(tree, (node) => {
			if (isElement(node, 'section') && node.properties?.dataFootnotes !== undefined) {
				walk(node, (li) => {
					if (isElement(li, 'li') && li.properties?.id) notes.set(String(li.properties.id), li);
				});
			}
		});
		if (notes.size === 0) return;

		const inserts = [];
		walk(tree, (node, parent) => {
			if (!isElement(node, 'sup') || !parent) return;
			const ref = node.children.find((c) => isElement(c, 'a') && c.properties?.dataFootnoteRef !== undefined);
			const li = ref && notes.get(String(ref.properties.href).replace(/^#/, ''));
			if (!li) return;
			const label = ref.children.map((c) => c.value ?? '').join('');
			const body = toInline(stripBackrefs(structuredClone(li)).children);
			inserts.push({
				parent,
				after: node,
				sidenote: {
					type: 'element',
					tagName: 'span',
					properties: { className: ['sidenote'] },
					children: [
						{ type: 'element', tagName: 'span', properties: { className: ['sidenote-num'] }, children: [{ type: 'text', value: label }] },
						{ type: 'text', value: ' ' },
						...body,
					],
				},
			});
		});

		for (const { parent, after, sidenote } of inserts) {
			parent.children.splice(parent.children.indexOf(after) + 1, 0, sidenote);
		}
	};
}
