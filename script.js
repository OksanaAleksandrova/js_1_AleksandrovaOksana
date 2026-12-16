const pairInput = document.getElementById('pair');
const addButton = document.getElementById('add-btn');
const pairList = document.getElementById('pair-list');
const sortNameButton = document.getElementById('sort-name-btn');
const sortValueButton = document.getElementById('sort-value-btn');
const deleteButton = document.getElementById('delete-btn');


// ------------------- Add Button -------------------

addButton.addEventListener('click', function () {

    const parts = pairInput.value.split('=');

    if (parts.length !== 2) {
        alert('Please use the format: Name=Value');
        return;
    }

    const name = parts[0].trim();
    const value = parts[1].trim();


    // ------------------- Pair Validation -------------------


    if (name === '' || value === '') {
        alert('Both Name and Value are required');
        return;
    }

    const isNameValid = /^[a-zA-Z0-9]+$/.test(name);
    const isValueValid = /^[a-zA-Z0-9]+$/.test(value);
    if (!isNameValid || !isValueValid) {
        alert('Name and Value can contain only letters and numbers');
        return;
    }


    // ------------------- Add to the Pair List -------------------

    const option = document.createElement('option');
    option.value = `${name}=${value}`;
    option.textContent = `${name}=${value}`;

    pairList.appendChild(option);
    pairInput.value = '';

});


// ------------------- Sort by Name Button -------------------

sortNameButton.addEventListener('click', function () {

    const options = [...pairList.options];


    options.sort(function (a, b) {

        const aName = a.value.split('=')[0];
        const bName = b.value.split('=')[0];

        // Sorting that takes into account numbers within names (e.g., item1)
        return aName.localeCompare(bName, undefined, {numeric: true});

    });

    options.forEach(function (option) {
        pairList.appendChild(option);
    });

});


// ------------------- Sort by Value Button -------------------

// Sort the pairs by Value:
// - sort numeric values as numbers;
// - place numeric values before text values;
// - sort text values alphabetically.

sortValueButton.addEventListener('click', function () {

    const options = [...pairList.options];

    options.sort(function (a, b) {

        const aValue = a.value.split('=')[1];
        const bValue = b.value.split('=')[1];

        // Checking whether the values are numbers
        const aIsNumber = /^[0-9]+$/.test(aValue);
        const bIsNumber = /^[0-9]+$/.test(bValue);

        // If both values are numeric
        if (aIsNumber && bIsNumber) {
            return Number(aValue) - Number(bValue);
        }

        // If only one value is numeric
        if (aIsNumber) {
            return -1;
        } else if (bIsNumber) {
            return 1;
        }

        // If both values are text
        return aValue.localeCompare(bValue);
    });


    options.forEach(function (option) {
        pairList.appendChild(option);
    });


});


// ------------------- Delete Button -------------------

deleteButton.addEventListener('click', function () {

    const options = [...pairList.selectedOptions];

    options.forEach(function (option) {
        option.remove();
    });

});
