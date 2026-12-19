'use strict';
(() => {
    const selector = '#stream.normal > .flux > .flux_header';
    const label = 'Mark all above as read (including this article)';
    function addButtons(root) {
        if (!window.context || window.context.anonymous ||
            typeof window.mark_previous_read !== 'function') return;
        const headers = root.matches?.(selector) ? [root] : root.querySelectorAll(selector);
        for (const header of headers) {
            if (header.querySelector('.mark-above-item')) continue;
            const article = header.closest('.flux');
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'mark-above-button';
            button.title = label;
            button.setAttribute('aria-label', label);
            const svgNS = 'http://www.w3.org/2000/svg';
            const icon = document.createElementNS(svgNS, 'svg');
            icon.setAttribute('class', 'mark-above-icon');
            icon.setAttribute('viewBox', '0 0 24 24');
            icon.setAttribute('fill', 'none');
            icon.setAttribute('stroke', 'currentColor');
            icon.setAttribute('stroke-width', '2');
            icon.setAttribute('stroke-linecap', 'round');
            icon.setAttribute('stroke-linejoin', 'round');
            icon.setAttribute('aria-hidden', 'true');
            icon.setAttribute('focusable', 'false');
            const strokes = document.createElementNS(svgNS, 'path');
            strokes.setAttribute('d', 'm3 6 2 2 4-4 M12 6h9 m-18 7 2 2 4-4 M12 13h9 m-18 7 2 2 4-4 M12 20h9');
            icon.append(strokes);
            button.append(icon);
            button.addEventListener('click', event => {
                event.preventDefault();
                event.stopPropagation();
                let count = 0;
                for (let entry = article; entry; entry = entry.previousElementSibling) {
                    if (entry.matches('.flux.not_read[data-entry]')) count++;
                }
                if (!count) return;
                if (count > 100 && !window.confirm(`Mark ${count} loaded articles as read?`)) return;
                window.mark_previous_read(article);
            });
            // Some themes group the date with the title in a nested row.
            const date = header.querySelector(':scope > .item.date') ||
                header.querySelector('.date, time[datetime]');
            const nested = date && date.parentElement !== header;
            const item = document.createElement(nested ? 'span' : 'li');
            item.className = nested ? 'mark-above-item' : 'item mark-above-item';
            item.append(button);
            (date?.parentElement || header).insertBefore(item, date);
        }
    }
    let observer;
    function init() {
        const stream = document.querySelector('#stream.normal');
        if (!stream || observer || !window.context) return;
        addButtons(stream);
        observer = new MutationObserver(records => {
            for (const record of records) {
                for (const node of record.addedNodes) {
                    if (node.nodeType === Node.ELEMENT_NODE) addButtons(node);
                }
            }
        });
        observer.observe(stream, { childList: true, subtree: true });
    }
    document.addEventListener('freshrss:globalContextLoaded', init);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
