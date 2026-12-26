/* قهوة الناصية — منطق اللعبة */
(function () {
    'use strict';

    var TARGET = 10;
    var LIMIT = 3;
    var AR = function (v) {
        return String(v).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
    };

    var S = {
        phase: 'intro',
        customers: [],
        served: 0,
        stars: 0,
        angry: 0,
        mistakes: 0,
        spawnIn: 0.6,
        nextId: 1,
        selected: null,
        pop: null
    };

    var stage = document.getElementById('stage');
    var seats = Array.prototype.slice.call(document.querySelectorAll('.ahwa-seat'));
    var tray = document.getElementById('tray');
    var hintEl = document.getElementById('hint');
    var ovIntro = document.getElementById('ov-intro');
    var ovWin = document.getElementById('ov-win');
    var ovLose = document.getElementById('ov-lose');
    var sigs = ['', '', ''];
    var hintTimer = null;
    var popTimer = null;

    document.getElementById('backdrop').innerHTML = backdropSVG();
    document.getElementById('hud-star').innerHTML = starSVG(16, true);
    document.getElementById('hud-target').textContent = AR(TARGET);

    DRINKS.forEach(function (d) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'ahwa-drink';
        b.setAttribute('data-drink', d.id);
        b.innerHTML = glassSVG(d.id, 30) + '<span>' + d.name + '</span>';
        b.addEventListener('click', function () {
            if (S.phase !== 'play') return;
            S.selected = S.selected === d.id ? null : d.id;
            render();
        });
        tray.appendChild(b);
    });

    function fresh() {
        S.customers = [];
        S.served = 0;
        S.stars = 0;
        S.angry = 0;
        S.mistakes = 0;
        S.spawnIn = 0.6;
        S.nextId = 1;
        S.selected = null;
        S.pop = null;
        sigs = ['', '', ''];
    }

    function start() {
        fresh();
        S.phase = 'play';
        render();
    }

    function step(dt) {
        var angry = S.angry;
        var list = S.customers.map(function (c) {
            if (c.mood !== 'wait') return Object.assign({}, c, { leaveIn: c.leaveIn - dt });
            var p = c.patience - dt;
            if (p <= 0) {
                angry += 1;
                return Object.assign({}, c, { patience: 0, mood: 'angry', leaveIn: 1.4 });
            }
            return Object.assign({}, c, { patience: p, wrong: Math.max(0, c.wrong - dt) });
        });
        list = list.filter(function (c) { return c.mood === 'wait' || c.leaveIn > 0; });

        var waiting = list.filter(function (c) { return c.mood === 'wait'; });
        if (waiting.length < 3) {
            S.spawnIn -= dt;
            if (S.spawnIn <= 0) {
                var taken = waiting.map(function (c) { return c.seat; });
                var free = [0, 1, 2].filter(function (s) { return taken.indexOf(s) < 0; });
                if (free.length) {
                    var maxP = Math.max(9, 16 - S.served * 0.7);
                    list.push({
                        id: S.nextId,
                        seat: free[Math.floor(Math.random() * free.length)],
                        look: S.nextId % 4,
                        drink: DRINKS[Math.floor(Math.random() * DRINKS.length)].id,
                        patience: maxP,
                        patienceMax: maxP,
                        mood: 'wait',
                        leaveIn: 0,
                        wrong: 0
                    });
                    S.nextId += 1;
                }
                S.spawnIn = Math.max(1.3, 2.7 - S.served * 0.12);
            }
        }
        S.customers = list;
        S.angry = angry;
    }

    function flash(text) {
        S.hint = text;
        if (hintTimer) clearTimeout(hintTimer);
        hintTimer = setTimeout(function () { S.hint = ''; render(); }, 1800);
        render();
    }

    function serve(seat) {
        if (S.phase !== 'play') return;
        var c = S.customers.filter(function (x) { return x.seat === seat && x.mood === 'wait'; })[0];
        if (!c) return;
        if (!S.selected) { flash('اختار المشروب من تحت الأول'); return; }
        if (c.drink === S.selected) {
            var fast = c.patience / c.patienceMax > 0.55;
            var gain = fast ? 2 : 1;
            S.served += 1;
            S.stars += gain;
            S.customers = S.customers.map(function (x) {
                return x.id === c.id ? Object.assign({}, x, { mood: 'happy', leaveIn: 1.0 }) : x;
            });
            S.selected = null;
            S.pop = { id: c.id, text: '+' + gain };
            sigs[seat] = '';
            if (popTimer) clearTimeout(popTimer);
            popTimer = setTimeout(function () { S.pop = null; sigs[seat] = ''; render(); }, 900);
            render();
            if (S.served >= TARGET) end('win');
        } else {
            S.mistakes += 1;
            S.customers = S.customers.map(function (x) {
                return x.id === c.id
                    ? Object.assign({}, x, { patience: Math.max(0.5, x.patience - 3.4), wrong: 0.6 })
                    : x;
            });
            sigs[seat] = '';
            flash('ده مش طلبه، بص على الفقاعة');
        }
    }

    function end(kind) {
        S.phase = kind;
        render();
    }

    function seatHTML(seat) {
        var c = S.customers.filter(function (x) { return x.seat === seat; })[0];
        if (!c) return tableSVG();
        var waiting = c.mood === 'wait';
        var pct = Math.max(0, Math.min(1, c.patience / c.patienceMax));
        var drink = DRINKS.filter(function (d) { return d.id === c.drink; })[0];
        var html = '<div class="ahwa-figure">';
        if (waiting) {
            html += '<div class="ahwa-bubble' + (c.wrong > 0 ? ' is-wrong' : '') + '">' +
                glassSVG(c.drink, 20) + '<span>' + drink.short + '</span></div>' +
                '<div class="ahwa-patience' + (pct < 0.35 ? ' is-low' : '') + '"><i style="width:' +
                (pct * 100).toFixed(1) + '%"></i></div>';
        } else if (c.mood === 'happy') {
            html += '<div class="ahwa-bubble ahwa-bubble-good"><span>تسلم إيدك</span></div>';
        } else {
            html += '<div class="ahwa-bubble ahwa-bubble-bad"><span>مشي زعلان</span></div>';
        }
        if (S.pop && S.pop.id === c.id) html += '<div class="ahwa-pop">' + S.pop.text + '</div>';
        html += '<button type="button" class="ahwa-hit' + (waiting ? '' : ' is-idle') + '"' +
            (waiting ? '' : ' disabled') +
            ' aria-label="' + (waiting ? 'اخدم الزبون اللي طالب ' + drink.name : 'زبون مشي') + '">' +
            customerSVG(c.look, c.mood) + '</button></div>';
        return html + tableSVG();
    }

    function render() {
        document.getElementById('hud-stars').textContent = AR(S.stars);
        document.getElementById('hud-served').textContent = AR(S.served);
        var faces = document.querySelectorAll('.ahwa-faces i');
        for (var i = 0; i < faces.length; i++) {
            faces[i].className = i < S.angry ? 'is-on' : '';
        }

        seats.forEach(function (el, seat) {
            var c = S.customers.filter(function (x) { return x.seat === seat; })[0];
            var sig = c ? [c.id, c.mood, c.drink, c.wrong > 0 ? 1 : 0, S.pop && S.pop.id === c.id ? 1 : 0].join(':') : 'none';
            if (sig !== sigs[seat]) {
                el.innerHTML = seatHTML(seat);
                sigs[seat] = sig;
            }
            var bar = el.querySelector('.ahwa-patience i');
            if (bar && c && c.mood === 'wait') {
                bar.style.width = (Math.max(0, Math.min(1, c.patience / c.patienceMax)) * 100).toFixed(1) + '%';
            }
        });

        Array.prototype.forEach.call(tray.children, function (b) {
            var id = b.getAttribute('data-drink');
            b.classList.toggle('is-selected', S.selected === id);
            b.setAttribute('aria-pressed', S.selected === id ? 'true' : 'false');
            b.disabled = S.phase !== 'play';
        });

        var text = S.hint || (S.selected
            ? 'اختار الزبون اللي طالب ' + DRINKS.filter(function (d) { return d.id === S.selected; })[0].name
            : 'اختار مشروب');
        hintEl.textContent = text;
        hintEl.classList.toggle('is-on', !!S.hint);

        ovIntro.hidden = S.phase !== 'intro';
        ovWin.hidden = S.phase !== 'win';
        ovLose.hidden = S.phase !== 'lose';
        if (S.phase === 'win') {
            var rating = S.stars >= 14 ? 3 : S.stars >= 9 ? 2 : 1;
            var stars = '';
            for (var s = 0; s < 3; s++) stars += starSVG(34, s < rating);
            document.getElementById('win-stars').innerHTML = stars;
            document.getElementById('win-stars').setAttribute('aria-label', AR(rating) + ' من ٣ نجوم');
            document.getElementById('win-line').textContent = 'خدمت ' + AR(TARGET) + ' زبائن وجمعت ' +
                AR(S.stars) + ' نجمة. ' + (S.angry === 0 ? 'ومحدش مشي زعلان.' :
                S.angry === 1 ? 'وزبون واحد مشي زعلان.' : 'و' + AR(S.angry) + ' زبائن مشيوا زعلانين.');
        }
        if (S.phase === 'lose') {
            document.getElementById('lose-line').textContent = 'خدمت ' + AR(S.served) + ' من ' + AR(TARGET) +
                '، وجمعت ' + AR(S.stars) + ' نجمة. جرّب تاني وخد بالك من الفقاعات.';
        }
    }

    stage.addEventListener('click', function (e) {
        var btn = e.target.closest ? e.target.closest('.ahwa-hit') : null;
        if (!btn) return;
        var seat = Number(btn.parentNode.parentNode.getAttribute('data-seat'));
        serve(seat);
    });

    document.getElementById('btn-start').addEventListener('click', start);
    document.getElementById('btn-again').addEventListener('click', start);
    document.getElementById('btn-retry').addEventListener('click', start);

    var ticker = setInterval(function () {
        if (S.phase !== 'play') return;
        step(0.12);
        render();
        if (S.angry >= LIMIT && S.phase === 'play') end('lose');
    }, 120);

    /* حالة تجريبية للتصوير فقط: ?state=play|win|lose */
    var q = (location.search.match(/[?&]state=([a-z]+)/) || [])[1];
    if (q === 'play' || q === 'win' || q === 'lose') {
        start();
        if (q === 'play') {
            S.customers = [
                { id: 1, seat: 0, look: 0, drink: 'tea', patience: 11, patienceMax: 16, mood: 'wait', leaveIn: 0, wrong: 0 },
                { id: 2, seat: 1, look: 3, drink: 'coffee', patience: 5, patienceMax: 16, mood: 'wait', leaveIn: 0, wrong: 0 },
                { id: 3, seat: 2, look: 2, drink: 'mint', patience: 14, patienceMax: 16, mood: 'wait', leaveIn: 0, wrong: 0 }
            ];
            S.served = 4;
            S.stars = 6;
            S.angry = 1;
            S.spawnIn = 99;
            S.nextId = 4;
            sigs = ['', '', ''];
            S.phase = 'play';
        } else {
            S.served = q === 'win' ? TARGET : 4;
            S.stars = q === 'win' ? 18 : 5;
            S.angry = q === 'win' ? 0 : 3;
            S.phase = q;
        }
        render();
    } else {
        render();
    }
})();
