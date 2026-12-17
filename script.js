const pairInput = document.getElementById('pair');
const addForm = document.getElementById('add-form');
const errorMessage = document.getElementById('error-message');
const pairList = document.getElementById('pair-list');
const sortNameButton = document.getElementById('sort-name-btn');
const sortValueButton = document.getElementById('sort-value-btn');
const deleteButton = document.getElementById('delete-btn');

// ------------------- Error Helpers -------------------

function showError(message) {
    errorMessage.textContent = message;
    pairInput.classList.add('invalid');
    pairInput.focus();
}

function clearError() {
    errorMessage.textContent = '';
    pairInput.classList.remove('invalid');
}

// The error disappears as soon as the user starts typing again
pairInput.addEventListener('input', clearError);


// ------------------- Add Pair (button click or Enter) -------------------

addForm.addEventListener('submit', function (event) {

    event.preventDefault();

    const parts = pairInput.value.split('=');
    if (parts.length !== 2) {
        showError('Please use the format: Name=Value');
        return;
    }

    const name = parts[0].trim();
    const value = parts[1].trim();
    if (name === '' || value === '') {
        showError('Both Name and Value are required');
        return;
    }

    const isNameValid = /^[a-zA-Z0-9]+$/.test(name);
    const isValueValid = /^[a-zA-Z0-9]+$/.test(value);
    if (!isNameValid || !isValueValid) {
        showError('Name and Value can contain only Latin letters and numbers');
        return;
    }


    // Do not add a pair that is already in the list
    const newPair = `${name}=${value}`;
    const options = [...pairList.options];
    const isDuplicate = options.some(function (option) {
        return option.value === newPair;
    });

    if (isDuplicate) {
        showError('This pair is already in the list');
        return;
    }


    // ------------------- Add to the Pair List -------------------

    const option = document.createElement('option');
    option.value = newPair;
    option.textContent = newPair;
    pairList.appendChild(option);

    pairInput.value = '';
    pairInput.focus(); // ready for the next entry
});


// ------------------- Sorting Helper -------------------

// Puts the sorted options back into the list
function renderOptions(options) {
    options.forEach(function (option) {
        pairList.appendChild(option);
    });
}


// ------------------- Sort by Name Button -------------------

sortNameButton.addEventListener('click', function () {

    const options = [...pairList.options];


    options.sort(function (a, b) {

        const aName = a.value.split('=')[0];
        const bName = b.value.split('=')[0];

        // Sorting that takes into account numbers within names (e.g., item1)
        return aName.localeCompare(bName, undefined, {numeric: true});

    });

    renderOptions(options);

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

        // If both values are text (digits inside text are compared as numbers: item2 before item10)
        return aValue.localeCompare(bValue, undefined, {numeric: true});
    });


    renderOptions(options);

});


// ------------------- Delete Button -------------------

deleteButton.addEventListener('click', function () {

    const options = [...pairList.selectedOptions];

    options.forEach(function (option) {
        option.remove();
    });

});
