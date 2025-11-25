document.addEventListener('DOMContentLoaded', function() {
    const filterInputs = document.querySelectorAll('.filter-input');
    const productTable = document.getElementById('product-table');

    if (filterInputs.length > 0 && productTable) {
        const tableRows = productTable.getElementsByTagName('tbody')[0].getElementsByTagName('tr');

        filterInputs.forEach(input => {
            input.addEventListener('keyup', filterTable);
        });

        function filterTable() {
            const filters = Array.from(filterInputs).map(input => input.value.toUpperCase());

            for (let i = 0; i < tableRows.length; i++) {
                let display = true;
                const cells = tableRows[i].getElementsByTagName('td');

                for (let j = 0; j < filters.length; j++) {
                    if (filters[j] !== '') {
                        const cellValue = cells[j].textContent || cells[j].innerText;
                        if (cellValue.toUpperCase().indexOf(filters[j]) === -1) {
                            display = false;
                            break;
                        }
                    }
                }
                tableRows[i].style.display = display ? '' : 'none';
            }
        }
    }
});
