document.addEventListener('DOMContentLoaded', function() {
    const user = requireAuth();
    if (!user) return;

    document.getElementById('userGreeting').textContent = `Welcome, ${user.name}`;
    document.getElementById('logoutBtn').addEventListener('click', logout);

    const donorName = document.getElementById('donorName');
    const donorAge = document.getElementById('donorAge');
    const donorBloodGroup = document.getElementById('donorBloodGroup');
    const organDonated = document.getElementById('organDonated');
    const donorContact = document.getElementById('donorContact');
    const donorAddress = document.getElementById('donorAddress');
    const addDonorBtn = document.getElementById('addDonorBtn');
    const cancelEditBtn = document.getElementById('cancelEditBtn');
    const formTitle = document.getElementById('formTitle');
    const donorFormError = document.getElementById('donorFormError');
    const donorList = document.getElementById('donorList');
    const emptyState = document.getElementById('emptyState');
    const searchOrgan = document.getElementById('searchOrgan');
    const searchBtn = document.getElementById('searchBtn');

    const DONORS_KEY = 'dms_donors';
    const donors = JSON.parse(localStorage.getItem(DONORS_KEY) || '[]');
    let editingDonor = null;

    function saveDonors() {
        localStorage.setItem(DONORS_KEY, JSON.stringify(donors));
    }

    function clearForm() {
        donorName.value = '';
        donorAge.value = '';
        donorBloodGroup.value = '';
        organDonated.value = '';
        donorContact.value = '';
        donorAddress.value = '';
    }

    function enterEditMode(donor) {
        editingDonor = donor;
        donorName.value = donor.name;
        donorAge.value = donor.age;
        donorBloodGroup.value = donor.bloodGroup;
        organDonated.value = donor.organDonated;
        donorContact.value = donor.contact;
        donorAddress.value = donor.address;
        donorFormError.classList.remove('show');
        formTitle.textContent = 'Edit Donor';
        addDonorBtn.textContent = 'Update Donor';
        cancelEditBtn.style.display = 'inline-block';
    }

    function exitEditMode() {
        editingDonor = null;
        clearForm();
        formTitle.textContent = 'Add Donor';
        addDonorBtn.textContent = 'Add Donor';
        cancelEditBtn.style.display = 'none';
    }

    function renderDonors(donorArray) {
        donorList.innerHTML = '';
        emptyState.style.display = donorArray.length ? 'none' : 'block';
        donorArray.forEach(donor => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${donor.name}</td>
                <td>${donor.age}</td>
                <td>${donor.bloodGroup}</td>
                <td>${donor.organDonated}</td>
                <td>${donor.contact}</td>
                <td>${donor.address}</td>
                <td>
                    <button class="btn-outline btn-sm edit-btn">Edit</button>
                    <button class="btn-danger btn-sm delete-btn">Delete</button>
                </td>
            `;
            row.querySelector('.edit-btn').addEventListener('click', function() {
                enterEditMode(donor);
            });
            row.querySelector('.delete-btn').addEventListener('click', function() {
                if (editingDonor === donor) {
                    exitEditMode();
                }
                donors.splice(donors.indexOf(donor), 1);
                saveDonors();
                renderVisibleDonors();
            });
            donorList.appendChild(row);
        });
    }

    function renderVisibleDonors() {
        const searchTerm = searchOrgan.value.trim().toLowerCase();
        const visibleDonors = searchTerm
            ? donors.filter(donor => donor.organDonated.toLowerCase() === searchTerm)
            : donors;
        renderDonors(visibleDonors);
    }

    addDonorBtn.addEventListener('click', function() {
        const donorData = {
            name: donorName.value.trim(),
            age: donorAge.value.trim(),
            bloodGroup: donorBloodGroup.value.trim(),
            organDonated: organDonated.value.trim(),
            contact: donorContact.value.trim(),
            address: donorAddress.value.trim()
        };

        if (donorData.name && donorData.age && donorData.bloodGroup && donorData.organDonated && donorData.contact && donorData.address) {
            donorFormError.classList.remove('show');

            if (editingDonor) {
                Object.assign(editingDonor, donorData);
                exitEditMode();
            } else {
                donors.push(donorData);
                clearForm();
            }
            saveDonors();
            renderDonors(donors);
        } else {
            donorFormError.textContent = 'Please fill in all fields.';
            donorFormError.classList.add('show');
        }
    });

    cancelEditBtn.addEventListener('click', exitEditMode);

    searchBtn.addEventListener('click', renderVisibleDonors);

    renderDonors(donors);
});
