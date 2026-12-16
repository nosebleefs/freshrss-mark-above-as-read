'use strict';
(() => {
    const selector = '#stream.normal > .flux > .flux_header';
    const label = 'Mark this article and everything above it as read';
    function addButtons(root) {
        if (!window.context || window.context.anonymous ||
            typeof window.mark_previous_read !== 'function') return;
        const headers = root.matches?.(selector) ? [root] : root.querySelectorAll(selector);
        for (const header of headers) {
            if (header.querySelector('.mark-above-item')) continue;
            const article = header.closest('.flux');
            const item = document.createElement('li');
            item.className = 'item mark-above-item';
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'mark-above-button';
            button.title = label;
            button.setAttribute('aria-label', label);
            const icon = document.createElement('span');
            icon.textContent = '↑✓';
            icon.setAttribute('aria-hidden', 'true');
            const text = document.createElement('span');
            text.className = 'mark-above-label';
            text.textContent = ' Mark above as read';
            text.setAttribute('aria-hidden', 'true');
            button.append(icon, text);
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
            item.append(button);
            header.append(item);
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
