// Sơ đồ cho câu "Label the plan" của Listening Part 2. Tên sơ đồ khớp với [plan:tên] trong nghe2.js. Chữ cái là chỗ phải tìm.
const room = ([x, y, w, h, name]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#1d2440" stroke="#4a557d"/><text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle"${name.length === 1 ? ' style="font-size:16px;font-weight:700;fill:#eef0f8"' : ''}>${name}</text>`;
const word = (x, y, name) => `<text x="${x}" y="${y}" text-anchor="middle">${name}</text>`;
const plan = (caption, label, height, under, rooms, over = '') => `<figure lang="en" class="plan-fig"><figcaption>${caption}</figcaption>
<svg viewBox="0 0 360 ${height}" role="img" aria-label="${label}">${under}${rooms.map(room).join('')}${over}</svg></figure>`;

export default {
  farm: plan(
    'Hollow Lane City Farm',
    'Gate at the bottom centre. C is on the left of the gate and the café is on the right. A path goes up to the pond in the centre, and on to the main barn at the top. Between the pond and the barn, A is on the left of the path and B is on the right. From the pond, one path goes right, with E above it, D below it and G at the end. Another path goes left, with F below it and H at the end.',
    340,
    '<path d="M180 318V60M30 185H330" stroke="#2a3354" stroke-width="16" fill="none"/><ellipse cx="180" cy="185" rx="42" ry="27" fill="#17324a" stroke="#3f6d91"/>',
    [[132, 12, 96, 46, 'Main barn'], [92, 82, 60, 36, 'A'], [208, 82, 60, 36, 'B'], [88, 262, 62, 38, 'C'], [210, 262, 78, 38, 'Café'], [240, 204, 52, 36, 'D'], [240, 130, 52, 36, 'E'], [68, 204, 52, 36, 'F'], [308, 162, 46, 46, 'G'], [6, 162, 46, 46, 'H']],
    word(180, 189, 'Pond') + word(180, 334, 'Gate'),
  ),
  museum: plan(
    'Harbour Museum, ground floor',
    'Entrance at the bottom centre, with the Mary Ellen in the middle of the hall. On the left wall, from the bottom: the shop, A, and B in the top corner. On the far wall: C on the left and D on the right. On the right wall, from the bottom: G, which faces the shop, F, which faces A, and E in the top corner.',
    340,
    '<rect x="8" y="8" width="344" height="304" fill="none" stroke="#4a557d"/><path d="M150 312H210" stroke="#0d1020" stroke-width="5"/><ellipse cx="180" cy="176" rx="46" ry="88" fill="#17324a" stroke="#3f6d91"/>',
    [[8, 240, 78, 72, 'Shop'], [8, 148, 78, 72, 'A'], [8, 8, 78, 66, 'B'], [98, 8, 78, 48, 'C'], [184, 8, 78, 48, 'D'], [274, 8, 78, 66, 'E'], [274, 148, 78, 72, 'F'], [274, 240, 78, 72, 'G']],
    word(180, 180, 'Mary Ellen') + word(180, 333, 'Entrance'),
  ),
  house: plan(
    'Ashby House, ground floor',
    'Front door at the bottom, with a corridor going straight up to the back door and the yard. On the left of the corridor, from the bottom: the office, the stairs, A and B. On the right, from the bottom: C, D, E and F. In the yard, G is the building on the left and H is the building on the right.',
    372,
    '<rect x="20" y="8" width="320" height="82" fill="none" stroke="#4a557d" stroke-dasharray="5 4"/><path d="M180 346V90" stroke="#2a3354" stroke-width="72" fill="none"/>',
    [[20, 290, 122, 56, 'Office'], [20, 236, 122, 54, 'Stairs'], [20, 168, 122, 68, 'A'], [20, 90, 122, 78, 'B'], [218, 290, 122, 56, 'C'], [218, 236, 122, 54, 'D'], [218, 182, 122, 54, 'E'], [218, 90, 122, 92, 'F'], [34, 22, 64, 42, 'G'], [262, 22, 64, 42, 'H']],
    word(180, 46, 'Yard') + word(180, 106, 'Back door') + word(180, 366, 'Front door'),
  ),
};
