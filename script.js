const pairInput = document.getElementById('pair');
const addButton = document.getElementById('add-btn');
const pairList = document.getElementById('pair-list');
const sortNameButton = document.getElementById('sort-name-btn');
const sortValueButton = document.getElementById('sort-value-btn');



// ------------------- Add Button -------------------

addButton.addEventListener('click', function () {

    const parts = pairInput.value.split('=');

    const name = parts[0].trim();
    const value = parts[1].trim();



    // ------------------- Pair Validation -------------------

    if (name === '' || value === '') {
        console.log('Fill out both parts');
        return;
    }

    const isNameValid = /^[a-zA-Z0-9]+$/.test(name);
    const isValueValid = /^[a-zA-Z0-9]+$/.test(value);
    if (!isNameValid || !isValueValid) {
        console.log('Name or Value is invalid');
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

sortNameButton.addEventListener('click', function() {

    const options = [...pairList.options];


    options.sort(function(a, b) {
        return a.value.split('=')[0].localeCompare(b.value.split('=')[0]);
    });


    options.forEach(function(option) {
        pairList.appendChild(option);
    });


});




// ------------------- Sort by Value Button -------------------

sortValueButton.addEventListener('click', function() {

    const options = [...pairList.options];


    options.sort(function(a, b) {
        return a.value.split('=')[1].localeCompare(b.value.split('=')[1]);
    });


    options.forEach(function(option) {
        pairList.appendChild(option);
    });


});
