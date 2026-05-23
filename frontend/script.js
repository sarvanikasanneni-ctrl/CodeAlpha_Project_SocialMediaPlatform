const API = "http://localhost:5000/api/posts";

async function createPost() {
    const username = document.getElementById("username").value;
    const content = document.getElementById("content").value;

    await fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, content })
    });

    loadPosts();
}

async function loadPosts() {
    const res = await fetch(API);
    const posts = await res.json();

    const postsDiv = document.getElementById("posts");
    postsDiv.innerHTML = "";

    posts.forEach(post => {
        postsDiv.innerHTML += `
            <div class="post">
                <h3>${post.username}</h3>
                <p>${post.content}</p>
                <button onclick="likePost('${post._id}')">
                    Like (${post.likes})
                </button>
            </div>
        `;
    });
}

async function likePost(id) {
    await fetch(`${API}/like/${id}`, {
        method: "PUT"
    });

    loadPosts();
}

loadPosts();