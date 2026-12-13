(() => {
    const sidebar = document.getElementById('dashboard-sidebar');
    const content = document.getElementById('dashboard-content');
    const openButton = document.getElementById('sidebar-open');
    const closeButton = document.getElementById('sidebar-close');
    const overlay = document.getElementById('sidebar-overlay');
    if (!sidebar || !content || !openButton || !closeButton || !overlay) return;

    const mobile = window.matchMedia('(max-width: 767px)');

    function setSidebar(open, restoreFocus = true) {
        const expanded = mobile.matches && open;
        document.body.classList.toggle('sidebar-open', expanded);
        openButton.setAttribute('aria-expanded', String(expanded));
        overlay.hidden = !expanded;
        // Move focus before making its former container inert.
        if (expanded) {
            sidebar.inert = false;
            closeButton.focus();
        } else {
            content.inert = false;
            if (mobile.matches && restoreFocus) openButton.focus();
            else if (!mobile.matches && document.activeElement === closeButton) {
                sidebar.querySelector('a[href], .nav-toggle')?.focus();
            }
        }
        sidebar.inert = mobile.matches && !expanded;
        content.inert = expanded;
    }

    openButton.addEventListener('click', () => setSidebar(true));
    closeButton.addEventListener('click', () => setSidebar(false));
    overlay.addEventListener('click', () => setSidebar(false));
    mobile.addEventListener('change', () => setSidebar(false, false));

    sidebar.addEventListener('click', event => {
        const toggle = event.target.closest('.nav-toggle');
        if (!toggle) return;
        const children = document.getElementById(toggle.getAttribute('aria-controls'));
        if (!children) return;
        const expanded = toggle.getAttribute('aria-expanded') !== 'true';
        toggle.setAttribute('aria-expanded', String(expanded));
        children.hidden = !expanded;
    });

    document.addEventListener('keydown', event => {
        if (!document.body.classList.contains('sidebar-open')) return;
        if (event.key === 'Escape') {
            event.preventDefault();
            setSidebar(false);
            return;
        }
        if (event.key !== 'Tab') return;
        const items = [...sidebar.querySelectorAll('a[href], button:not([disabled])')]
            .filter(element => element.tabIndex >= 0 && !element.closest('[inert]') && element.getClientRects().length > 0);
        const first = items[0];
        const last = items[items.length - 1];
        if (!first) return;
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    });
    setSidebar(false, false);
})();
