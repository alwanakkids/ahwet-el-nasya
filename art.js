/* قهوة الناصية — الرسومات، كلها SVG مرسوم هنا */
const DRINKS = [
    { id: 'tea', name: 'شاي', short: 'شاي' },
    { id: 'coffee', name: 'قهوة', short: 'قهوة' },
    { id: 'mint', name: 'شاي بالنعناع', short: 'نعناع' }
];

function glassSVG(drink, size) {
    size = size || 30;
    if (drink === 'coffee') {
        return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 40 40" aria-hidden="true">' +
            '<ellipse cx="20" cy="33" rx="15" ry="4" fill="#e6d3b6"/>' +
            '<path d="M8 12h20v11a10 10 0 0 1-20 0z" fill="#fdf6e9" stroke="#c9b18d" stroke-width="1.2"/>' +
            '<path d="M8 12h20v4H8z" fill="#5a3722"/>' +
            '<path d="M28 15h4a3.5 3.5 0 0 1 0 7h-4" fill="none" stroke="#c9b18d" stroke-width="1.6"/>' +
            '<path d="M15 8c0-2 2-2 2-4M21 8c0-2 2-2 2-4" stroke="#c9b18d" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>';
    }
    var liquid = drink === 'mint' ? '#c07f2e' : '#c07430';
    var leaves = drink === 'mint'
        ? '<g fill="#5f8a4a"><ellipse cx="20" cy="11" rx="5.5" ry="2.6"/><ellipse cx="17" cy="9" rx="2.6" ry="1.6"/></g>'
        : '';
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 40 40" aria-hidden="true">' +
        '<path d="M11 6h18l-2.4 27a3 3 0 0 1-3 2.7h-7.2a3 3 0 0 1-3-2.7z" fill="#eef3f1" stroke="#b9c6c2" stroke-width="1.2"/>' +
        '<path d="M12.4 15h15.2l-1.6 17.4a2 2 0 0 1-2 1.8h-8a2 2 0 0 1-2-1.8z" fill="' + liquid + '"/>' +
        '<path d="M12.9 10.5h14.2" stroke="#ffffff" stroke-opacity=".55" stroke-width="1.6"/>' + leaves +
        '<path d="M11 6h18" stroke="#b9c6c2" stroke-width="2" stroke-linecap="round"/></svg>';
}

function starSVG(size, filled) {
    size = size || 18;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" aria-hidden="true">' +
        '<path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z" fill="' +
        (filled ? '#d8a13a' : 'none') + '" stroke="' + (filled ? '#b9821f' : '#c9b18d') +
        '" stroke-width="1.4" stroke-linejoin="round"/></svg>';
}

var LOOKS = [
    { robe: '#3f6b63', trim: '#2c4c46', skin: '#d9a878', hair: '#3a2a22', hat: 'tarboosh' },
    { robe: '#8a5a3b', trim: '#6b442c', skin: '#c98f62', hair: '#241a14', hat: 'cap' },
    { robe: '#6a6f9a', trim: '#4d5177', skin: '#e0b088', hair: '#5b5b5b', hat: 'hair' },
    { robe: '#a4685f', trim: '#82514a', skin: '#d3a074', hair: '#2f231d', hat: 'scarf' }
];

function customerSVG(look, mood) {
    var l = LOOKS[look % LOOKS.length];
    var hat = '';
    if (l.hat === 'tarboosh') {
        hat = '<path d="M30 30h40v-6a20 12 0 0 0-40 0z" fill="#a8352f"/>' +
            '<rect x="29" y="28" width="42" height="7" rx="3" fill="#8d2b26"/>' +
            '<path d="M50 22c2-6 8-6 10-2" stroke="#2b2b2b" stroke-width="1.6" fill="none"/>';
    } else if (l.hat === 'cap') {
        hat = '<path d="M28 34c0-13 10-20 22-20s22 7 22 20z" fill="#efe7d6"/>' +
            '<path d="M28 34h44" stroke="#d3c8b1" stroke-width="2"/>';
    } else if (l.hat === 'hair') {
        hat = '<path d="M28 40c0-16 9-24 22-24s22 8 22 24c-6-8-14-10-22-10s-16 2-22 10z" fill="' + l.hair + '"/>';
    } else {
        hat = '<path d="M50 14c-18 0-28 12-28 29 0 10 3 19 6 27l7-2c-3-9-4-17-4-25 0-12 8-19 19-19s19 7 19 19c0 8-1 16-4 25l7 2c3-8 6-17 6-27 0-17-10-29-28-29z" fill="#7c4b6b"/>' +
            '<path d="M50 15c-11 0-19 5-23 14 7-4 14-6 23-6s16 2 23 6c-4-9-12-14-23-14z" fill="#8d5a7c"/>' +
            '<path d="M23 68c-2 11 0 20 3 27l-7 6 6 7 9-8c-4-8-7-18-7-28z" fill="#6d3f5e"/>' +
            '<path d="M77 68c2 11 0 20-3 27l7 6-6 7-9-8c4-8 7-18 7-28z" fill="#6d3f5e"/>';
    }
    var face;
    if (mood === 'angry') {
        face = '<path d="M38 44l8 4M62 44l-8 4" stroke="#3b2a22" stroke-width="2.4" stroke-linecap="round"/>' +
            '<circle cx="42" cy="52" r="2.6" fill="#3b2a22"/><circle cx="58" cy="52" r="2.6" fill="#3b2a22"/>' +
            '<path d="M44 68c4-3 9-3 13 0" stroke="#3b2a22" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
    } else if (mood === 'happy') {
        face = '<path d="M38 51c2-3 6-3 8 0M54 51c2-3 6-3 8 0" stroke="#3b2a22" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
            '<path d="M43 64c3 4 11 4 14 0" stroke="#3b2a22" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
    } else {
        face = '<circle cx="42" cy="51" r="2.9" fill="#3b2a22"/><circle cx="58" cy="51" r="2.9" fill="#3b2a22"/>' +
            (l.hat === 'scarf' ? '<path d="M45 64h10" stroke="#3b2a22" stroke-width="2.2" stroke-linecap="round"/>' : '');
    }
    var stache = (l.hat !== 'scarf' && mood !== 'happy')
        ? '<path d="M40 57c5 4 15 4 20 0" stroke="#4a352a" stroke-width="3" fill="none" stroke-linecap="round"/>'
        : '';
    return '<svg viewBox="0 0 100 132" class="ahwa-customer" aria-hidden="true">' +
        '<path d="M16 132c0-26 12-42 34-42s34 16 34 42z" fill="' + l.robe + '"/>' +
        '<path d="M50 90v42" stroke="' + l.trim + '" stroke-width="2.4"/>' +
        '<path d="M34 96c4 8 4 20 2 36M66 96c-4 8-4 20-2 36" stroke="' + l.trim + '" stroke-width="1.6" fill="none"/>' +
        '<rect x="43" y="72" width="14" height="18" rx="6" fill="' + l.skin + '"/>' +
        '<ellipse cx="50" cy="50" rx="23" ry="26" fill="' + l.skin + '"/>' +
        '<ellipse cx="27" cy="52" rx="4" ry="6" fill="' + l.skin + '"/>' +
        '<ellipse cx="73" cy="52" rx="4" ry="6" fill="' + l.skin + '"/>' + hat + face + stache + '</svg>';
}

function tableSVG() {
    return '<svg viewBox="0 0 140 70" class="ahwa-table" aria-hidden="true">' +
        '<path d="M60 34h20v26H60z" fill="#5d3a24"/><path d="M48 62h44v8H48z" fill="#4a2d1b"/>' +
        '<ellipse cx="70" cy="30" rx="58" ry="16" fill="#7d4c2c"/>' +
        '<ellipse cx="70" cy="26" rx="58" ry="15" fill="#8f5a35"/>' +
        '<ellipse cx="70" cy="26" rx="48" ry="11" fill="#9c6640"/></svg>';
}

function backdropSVG() {
    var stripes = '';
    for (var i = 0; i < 8; i++) {
        stripes += '<rect x="' + (12 + i * 36) + '" y="14" width="14" height="286" fill="#d8bb8d"/>';
    }
    return '<svg viewBox="0 0 300 400" class="ahwa-backdrop" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        '<defs><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f3e4c6"/><stop offset="100%" stop-color="#e8d2ab"/></linearGradient>' +
        '<linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#b07a4a"/><stop offset="100%" stop-color="#8f5c33"/></linearGradient>' +
        '<radialGradient id="g" cx="0.5" cy="0.12" r="0.7"><stop offset="0%" stop-color="#ffd98a" stop-opacity=".55"/><stop offset="100%" stop-color="#ffd98a" stop-opacity="0"/></radialGradient></defs>' +
        '<rect width="300" height="400" fill="url(#w)"/>' +
        '<g opacity=".07">' + stripes + '</g>' +
        '<rect y="8" width="300" height="6" fill="#d8bb8d" opacity=".5"/>' +
        '<rect y="300" width="300" height="100" fill="url(#f)"/>' +
        '<path d="M0 300h300v8H0z" fill="#6f4526"/>' +
        '<path d="M0 340h300M0 372h300" stroke="#7d4c2c" stroke-width="2" opacity=".35"/>' +
        '<path d="M40 300v100M110 300v100M180 300v100M250 300v100" stroke="#7d4c2c" stroke-width="2" opacity=".25"/>' +
        '<circle cx="150" cy="132" r="31" fill="#7a4b2a"/><circle cx="150" cy="132" r="26" fill="#f8f1e2"/>' +
        '<circle cx="150" cy="132" r="2.6" fill="#4a2d1b"/>' +
        '<path d="M150 132v-15M150 132l11 7" stroke="#4a2d1b" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="M150 108v3M174 132h-3M150 156v-3M126 132h3" stroke="#8a6a4a" stroke-width="1.6" stroke-linecap="round"/>' +
        '<rect x="34" y="106" width="56" height="42" rx="3" fill="#f7efdf" stroke="#7a4b2a" stroke-width="3"/>' +
        '<path d="M42 140l12-16 9 11 7-8 12 13z" fill="#8fae9b"/><circle cx="76" cy="118" r="4" fill="#e0a94b"/>' +
        '<rect y="268" width="300" height="34" fill="#dcc298" opacity=".5"/>' +
        '<rect y="266" width="300" height="4" fill="#c9ab7d" opacity=".6"/>' +
        '<path d="M76 0v34" stroke="#4a2d1b" stroke-width="2"/><path d="M62 34h28l-6 16H68z" fill="#2f4a44"/><ellipse cx="76" cy="52" rx="7" ry="3" fill="#ffd98a"/>' +
        '<path d="M214 0v58" stroke="#4a2d1b" stroke-width="2"/><path d="M200 58h28l-6 16h-16z" fill="#2f4a44"/><ellipse cx="214" cy="76" rx="7" ry="3" fill="#ffd98a"/>' +
        '<path d="M262 300c0-16 4-26 12-34 4 10 4 24 0 34z" fill="#6f8f63"/>' +
        '<path d="M274 300c0-12 3-20 9-26 3 8 3 18 0 26z" fill="#88a878"/>' +
        '<path d="M258 296h34l-4 22h-26z" fill="#a4685f"/>' +
        '<rect width="300" height="400" fill="url(#g)"/></svg>';
}
