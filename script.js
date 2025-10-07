// Split Dinner Application - Core JavaScript

// Application state
let people = [];
let items = [];

// DOM elements
const personNameInput = document.getElementById('person-name');
const addPersonBtn = document.getElementById('add-person-btn');
const peopleList = document.getElementById('people-list');

const itemNameInput = document.getElementById('item-name');
const itemPriceInput = document.getElementById('item-price');
const addItemBtn = document.getElementById('add-item-btn');
const itemsList = document.getElementById('items-list');

const tipPercentInput = document.getElementById('tip-percent');
const taxPercentInput = document.getElementById('tax-percent');
const discountPercentInput = document.getElementById('discount-percent');

const subtotalEl = document.getElementById('subtotal');
const taxAmountEl = document.getElementById('tax-amount');
const discountAmountEl = document.getElementById('discount-amount');
const tipAmountEl = document.getElementById('tip-amount');
const totalAmountEl = document.getElementById('total-amount');

const individualResults = document.getElementById('individual-results');

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
    console.log('Split Dinner App Initialized');
    setupEventListeners();
    updateDisplay();
});

// Event listeners setup
function setupEventListeners() {
    // People management
    addPersonBtn.addEventListener('click', addPerson);
    personNameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addPerson();
    });

    // Items management
    addItemBtn.addEventListener('click', addItem);
    itemNameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && itemPriceInput.value) addItem();
    });
    itemPriceInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && itemNameInput.value) addItem();
    });

    // Calculation updates
    tipPercentInput.addEventListener('input', updateCalculations);
    taxPercentInput.addEventListener('input', updateCalculations);
    discountPercentInput.addEventListener('input', updateCalculations);
}

// People management functions
function addPerson() {
    const name = personNameInput.value.trim();
    
    if (!name) {
        alert('Please enter a person\'s name');
        return;
    }
    
    if (people.some(person => person.name.toLowerCase() === name.toLowerCase())) {
        alert('This person is already in the list');
        return;
    }

    const person = {
        id: Date.now(),
        name: name
    };

    people.push(person);
    personNameInput.value = '';
    
    updateDisplay();
    console.log('Added person:', person);
}

function removePerson(personId) {
    if (confirm('Are you sure you want to remove this person?')) {
        people = people.filter(person => person.id !== personId);
        
        // Remove person from all item assignments
        items.forEach(item => {
            item.assignedTo = item.assignedTo.filter(id => id !== personId);
        });
        
        updateDisplay();
        console.log('Removed person with ID:', personId);
    }
}

// Items management functions
function addItem() {
    const name = itemNameInput.value.trim();
    const price = parseFloat(itemPriceInput.value);
    
    if (!name) {
        alert('Please enter an item name');
        return;
    }
    
    if (isNaN(price) || price < 0) {
        alert('Please enter a valid price');
        return;
    }

    const item = {
        id: Date.now(),
        name: name,
        price: price,
        assignedTo: [] // Array of person IDs
    };

    items.push(item);
    itemNameInput.value = '';
    itemPriceInput.value = '';
    itemNameInput.focus();
    updateDisplay();
    console.log('Added item:', item);
}

function removeItem(itemId) {
    items = items.filter(item => item.id !== itemId);
    updateDisplay();
    console.log('Removed item with ID:', itemId);
}

function toggleItemAssignment(itemId, personId) {
    const item = items.find(item => item.id === itemId);
    if (!item) return;

    const assignedIndex = item.assignedTo.indexOf(personId);
    
    if (assignedIndex > -1) {
        // Remove assignment
        item.assignedTo.splice(assignedIndex, 1);
    } else {
        // Add assignment
        item.assignedTo.push(personId);
    }
    
    updateCalculations();
    console.log('Toggled assignment for item:', itemId, 'person:', personId);
}

// Display update functions
function updateDisplay() {
    renderPeople();
    renderItems();
    updateCalculations();
}

function renderPeople() {
    if (people.length === 0) {
        peopleList.innerHTML = '<div class="empty-state">No people added yet</div>';
        return;
    }

    peopleList.innerHTML = people.map(person => `
        <div class="person-item">
            <span>${person.name}</span>
            <button class="danger" onclick="removePerson(${person.id})">Remove</button>
        </div>
    `).join('');
}

function renderItems() {
    if (items.length === 0) {
        itemsList.innerHTML = '<div class="empty-state">No items added yet</div>';
        return;
    }

    itemsList.innerHTML = items.map(item => `
        <div class="item-row">
            <div class="item-info">
                <span class="item-name">${item.name}</span>
                <span class="item-price">$${item.price.toFixed(2)}</span>
                <button class="danger" onclick="removeItem(${item.id})">Remove</button>
            </div>
            <div class="item-assignments">
                ${people.map(person => `
                    <label class="assignment-checkbox">
                        <input type="checkbox" 
                               ${item.assignedTo.includes(person.id) ? 'checked' : ''}
                               onchange="toggleItemAssignment(${item.id}, ${person.id})">
                        ${person.name}
                    </label>
                `).join('')}
            </div>
        </div>
    `).join('');
}

// Calculation functions
function updateCalculations() {
    const subtotal = calculateSubtotal();
    const taxPercent = parseFloat(taxPercentInput.value) || 0;
    const discountPercent = parseFloat(discountPercentInput.value) || 0;
    const tipPercent = parseFloat(tipPercentInput.value) || 0;

    // Calculate amounts (precise decimal handling)
    const taxAmount = Math.round(subtotal * (taxPercent / 100) * 100) / 100;
    const afterTax = subtotal + taxAmount;
    const tipAmount = Math.round(afterTax * (tipPercent / 100) * 100) / 100;
    const afterTip = afterTax + tipAmount;
    const discountAmount = Math.round(afterTip * (discountPercent / 100) * 100) / 100;
    const total = afterTip - discountAmount;

    // Update display
    subtotalEl.textContent = formatCurrency(subtotal);
    taxAmountEl.textContent = formatCurrency(taxAmount);
    discountAmountEl.textContent = formatCurrency(discountAmount);
    tipAmountEl.textContent = formatCurrency(tipAmount);
    totalAmountEl.textContent = formatCurrency(total);

    // Update individual results
    renderIndividualResults(subtotal, taxAmount, discountAmount, tipAmount, total);
}

function calculateSubtotal() {
    return items.reduce((sum, item) => sum + item.price, 0);
}

function renderIndividualResults(subtotal, taxAmount, discountAmount, tipAmount, total) {
    if (people.length === 0 || items.length === 0) {
        individualResults.innerHTML = '<div class="empty-state">Add people and items to see individual totals</div>';
        return;
    }

    const results = people.map(person => {
        const personTotal = calculatePersonTotal(person.id, subtotal, taxAmount, discountAmount, tipAmount);
        const assignedItems = items.filter(item => item.assignedTo.includes(person.id));
        
        return {
            person: person,
            items: assignedItems,
            total: personTotal
        };
    });

    individualResults.innerHTML = results.map(result => `
        <div class="person-result">
            <h3>${result.person.name}</h3>
            ${result.items.map(item => {
                const itemCost = item.assignedTo.length > 0 ? item.price / item.assignedTo.length : 0;
                return `<div class="result-line">
                    <span>${item.name} ${item.assignedTo.length > 1 ? '(shared)' : ''}</span>
                    <span>${formatCurrency(itemCost)}</span>
                </div>`;
            }).join('')}
            ${result.items.length === 0 ? '<div class="result-line"><span>No items assigned</span><span>$0.00</span></div>' : ''}
            <div class="total-line">
                <span>Total (incl. tax, tip, discount)</span>
                <span>${formatCurrency(result.total)}</span>
            </div>
        </div>
    `).join('');
}

function calculatePersonTotal(personId, subtotal, taxAmount, discountAmount, tipAmount) {
    // Calculate person's share of items
    let personItemsTotal = 0;
    
    items.forEach(item => {
        if (item.assignedTo.includes(personId)) {
            personItemsTotal += item.price / item.assignedTo.length;
        }
    });

    if (subtotal === 0) return 0;

    // Calculate person's proportional share of tax and tip first
    const personRatio = personItemsTotal / subtotal;
    const personTax = Math.round(taxAmount * personRatio * 100) / 100;
    const personTip = Math.round(tipAmount * personRatio * 100) / 100;
    // Discount is now applied after tip
    const personPreDiscount = personItemsTotal + personTax + personTip;
    const personDiscount = Math.round(discountAmount * (personPreDiscount / (subtotal + taxAmount + tipAmount)) * 100) / 100;
    return Math.round((personPreDiscount - personDiscount) * 100) / 100;
}

// Utility functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2
    }).format(amount);
}

// Global functions for inline event handlers
window.removePerson = removePerson;
window.removeItem = removeItem;
window.toggleItemAssignment = toggleItemAssignment;
