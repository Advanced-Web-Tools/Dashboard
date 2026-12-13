(() => {
    document.addEventListener('click', event => {
        const toggle = event.target.closest('[data-password-toggle]');
        if (!toggle) return;
        const input = document.getElementById(toggle.getAttribute('aria-controls'));
        if (!input) return;

        const visible = input.type === 'password';
        input.type = visible ? 'text' : 'password';
        toggle.setAttribute('aria-pressed', String(visible));
    });

    function filterDropdown(dropdown, query) {
        const options = dropdown.querySelectorAll('[data-dropdown-option]');
        const filter = query.trim().toLocaleLowerCase();
        let matches = 0;
        options.forEach(option => {
            option.hidden = !option.textContent.toLocaleLowerCase().includes(filter);
            if (!option.hidden) matches += 1;
        });
        dropdown.querySelector('[data-dropdown-empty]').hidden = matches > 0;
    }

    document.addEventListener('input', event => {
        if (!event.target.matches('input[type="search"]')) return;
        const dropdown = event.target.closest('[data-dashboard-dropdown]');
        if (dropdown) filterDropdown(dropdown, event.target.value);
    });

    document.addEventListener('change', event => {
        const option = event.target.closest('[data-dropdown-option]');
        if (!option || !event.target.checked) return;
        updateDropdownValue(option.closest('[data-dashboard-dropdown]'));
    });

    function closeDropdown(details, focusTrigger) {
        details.open = false;
        const filter = details.querySelector('input[type="search"]');
        if (filter) {
            filter.value = '';
            filterDropdown(details.closest('[data-dashboard-dropdown]'), '');
        }
        if (focusTrigger) details.querySelector('summary').focus();
    }

    document.addEventListener('click', event => {
        document.querySelectorAll('[data-dashboard-dropdown] details[open]').forEach(details => {
            if (!details.contains(event.target)) closeDropdown(details, false);
        });
        const option = event.target.closest('[data-dropdown-option]');
        if (option && event.detail > 0) {
            setTimeout(() => closeDropdown(option.closest('details'), true), 0);
        }
    });

    document.addEventListener('keydown', event => {
        const details = event.target.closest('[data-dashboard-dropdown] details[open]');
        if (!details) return;
        if (event.key === 'Escape' || (event.key === 'Enter' && event.target.matches('input'))) {
            event.preventDefault();
            if (event.key === 'Enter' && event.target.matches('input[type="radio"]')) {
                event.target.click();
            }
            closeDropdown(details, true);
        }
    });

    document.addEventListener('invalid', event => {
        const option = event.target.closest('[data-dropdown-option]');
        if (!option) return;
        const details = option.closest('details');
        details.open = true;
        const filter = details.querySelector('input[type="search"]');
        if (filter) {
            filter.value = '';
            filterDropdown(details.closest('[data-dashboard-dropdown]'), '');
        }
    }, true);

    function updateDropdownValue(dropdown) {
        const selected = dropdown.querySelector('[data-dropdown-option]:has(:checked) span');
        dropdown.querySelector('[data-dropdown-value]').textContent = selected?.textContent
            ?? dropdown.dataset.dropdownPlaceholder;
    }

    document.addEventListener('reset', event => {
        queueMicrotask(() => {
            event.target.querySelectorAll('[data-dashboard-dropdown]').forEach(dropdown => {
                updateDropdownValue(dropdown);
                closeDropdown(dropdown.querySelector('details'), false);
            });
        });
    });
})();
