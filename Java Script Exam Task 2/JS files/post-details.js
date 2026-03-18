const params = new URLSearchParams(window.location.search);
const postId = params.get('postId');
const postInfoDiv = document.getElementById('postInfo');
const commentsContainer = document.getElementById('commentsContainer');

fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
    .then(res => res.json())
    .then(post => {
        postInfoDiv.innerHTML = `<pre>${JSON.stringify(post, null, 2)}</pre>`;
    });

fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`)
    .then(res => res.json())
    .then(comments => {
        comments.forEach(comment => {
            const commentDiv = document.createElement('div');
            commentDiv.classList.add('comment-card');
            commentDiv.innerHTML = `<pre>${JSON.stringify(comment, null, 2)}</pre>`;
            commentsContainer.appendChild(commentDiv);
        });
    });
