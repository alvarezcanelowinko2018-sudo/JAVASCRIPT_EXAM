const usersContainer = document.getElementById('usersContainer');

fetch('https://jsonplaceholder.typicode.com/users')
    .then(res => res.json())
    .then(users => {
        users.forEach(user => {
            const userDiv = document.createElement('div');
            userDiv.classList.add('user-card');
            userDiv.innerHTML = `
        <p><strong>ID:</strong> ${user.id}</p>
        <p><strong>Name:</strong> ${user.name}</p>
        <button onclick="goToDetails(${user.id})">Show Details</button>
      `;
            usersContainer.appendChild(userDiv);
        });
    });

function goToDetails(id) {
    window.location.href = `user-details.html?userId=${id}`;
}
