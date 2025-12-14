document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('address-form');
    const contactListDiv = document.getElementById('contact-list');
    
    // Array to store all contact objects
    let contacts = [];

    // Load contacts from local storage on startup (if any exist)
    if (localStorage.getItem('addressBookContacts')) {
        contacts = JSON.parse(localStorage.getItem('addressBookContacts'));
        renderContactList();
    }

    // --- Event Listener for Form Submission (The 'Add' button) ---
    form.addEventListener('submit', (event) => {
        // Prevent the default form submission (page reload)
        event.preventDefault();

        // 1. Capture the data from the form fields
        const newContact = {
            fullName: document.getElementById('fullName').value,
            phone: document.getElementById('phone').value,
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            email: document.getElementById('email').value,
        };

        // 2. Add the new contact to the array
        contacts.push(newContact);

        // 3. Save the updated array to the browser's Local Storage
        saveContactsToStorage();

        // 4. Update the displayed list and clear the form
        renderContactList();
        form.reset(); 
    });

    // --- Function to Save Data to Local Storage ---
    function saveContactsToStorage() {
        // Local Storage can only store strings, so we convert the array to JSON string
        localStorage.setItem('addressBookContacts', JSON.stringify(contacts));
    }

    // --- Function to Render the Contact List ---
    function renderContactList() {
        contactListDiv.innerHTML = ''; // Clear the current list

        if (contacts.length === 0) {
            contactListDiv.innerHTML = '<p style="text-align: center; color: #666;">No contacts added yet.</p>';
            return;
        }

        // Create a list element for the contacts
        const ul = document.createElement('ul');

        contacts.forEach((contact, index) => {
            const li = document.createElement('li');
            li.className = 'contact-item';

            // Display just the name and phone number for the list view
            li.innerHTML = `
                <strong>${contact.fullName}</strong> - ${contact.phone}
                <button class="delete-btn" data-index="${index}">Delete</button>
            `;
            
            // Add click listener to show details (as per your instruction)
            li.addEventListener('click', (e) => {
                // Ensure the click wasn't on the delete button
                if (!e.target.classList.contains('delete-btn')) {
                    showContactDetails(contact);
                }
            });

            ul.appendChild(li);
        });

        contactListDiv.appendChild(ul);
    }
    
    // --- Function to Handle Deletion ---
    contactListDiv.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete-btn')) {
            const index = e.target.getAttribute('data-index');
            // Remove 1 element starting at the given index
            contacts.splice(index, 1); 
            saveContactsToStorage();
            renderContactList();
        }
    });


    // --- Function to Show Full Details (Modal or Alert) ---
    function showContactDetails(contact) {
        alert(
            `Contact Details:\n\n` +
            `Full Name: ${contact.fullName}\n` +
            `Phone: ${contact.phone}\n` +
            `Email: ${contact.email}\n` +
            `City: ${contact.city}\n` +
            `Address: ${contact.address}`
        );
    }

    // Optional: Add some basic styling for the list elements
    const style = document.createElement('style');
    style.textContent = `
        .contact-item {
            list-style: none;
            padding: 10px;
            border: 1px solid #ccc;
            margin-top: 10px;
            cursor: pointer;
            text-align: left;
            display: flex;
            justify-content: space-between;
            align-items: center;
            background-color: #f9f9f9;
        }
        .contact-item:hover {
            background-color: #e0ffff;
        }
        #contact-list ul {
            padding: 0;
            margin-top: 20px;
        }
        .delete-btn {
            background-color: #ff4242;
            color: white;
            padding: 5px 10px;
            border: none;
            border-radius: 3px;
            cursor: pointer;
        }
        .delete-btn:hover {
            background-color: #cc3333;
        }
    `;
    document.head.appendChild(style);
});