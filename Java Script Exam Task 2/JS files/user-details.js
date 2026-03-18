const params = new URLSearchParams(window.location.search);
const userId = params.get('userId');
const userInfoDiv = document.getElementById('userInfo');
const postsContainer = document.getElementById('postsContainer');
const loadPostsBtn = document.getElementById('loadPostsBtn');

fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
    .then(res => res.json())
    .then(user => {
        userInfoDiv.innerHTML = `<pre>${JSON.stringify(user, null, 2)}</pre>`;
    });

loadPostsBtn.addEventListener('click', () => {
    fetch(`https://jsonplaceholder.typicode.com/users/${userId}/posts`)
        .then(res => res.json())
        .then(posts => {
            postsContainer.innerHTML = '';
            posts.forEach(post => {
                const postDiv = document.createElement('div');
                postDiv.classList.add('post-card');
                postDiv.innerHTML = `
          <p><strong>Title:</strong> ${post.title}</p>
          <button onclick="goToPost(${post.id})">Post Details</button>
        `;
                postsContainer.appendChild(postDiv);
            });
        });
});

function goToPost(postId) {
    window.location.href = `post-details.html?postId=${postId}`;
}
