const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const posts = [];
let nextPostId = 1;
let nextCommentId = 1;

// 1. Read all posts
app.get("/posts", (req, res) => {
    res.json(posts);
});

// 2. Read a single post by ID
app.get("/posts/:id", (req, res) => {
    const id = Number(req.params.id);
    const post = posts.find((p) => p.id === id);

    if (!post) {
        return res.status(404).json({ message: "Post not found" });
    }

    res.json(post);
});

// 3. Upload a new post
app.post("/posts", (req, res) => {
    const textTitle = req.body.title || req.body.name;
    const post = {
        id: nextPostId++,
        title: textTitle,
        name: textTitle,
        content: req.body.content,
        comments: []
    };

    posts.push(post);
    res.status(201).json(post);
});

// 4. Edit a post
app.put("/posts/:id", (req, res) => {
    const id = Number(req.params.id);
    const post = posts.find((p) => p.id === id);

    if (!post) {
        return res.status(404).json({ message: "Post not found" });
    }

    const updatedTitle = req.body.title || req.body.name;
    if (updatedTitle !== undefined) {
        post.title = updatedTitle;
        post.name = updatedTitle;
    }
    if (req.body.content !== undefined) {
        post.content = req.body.content;
    }

    res.json(post);
});

// 5. Delete a post
app.delete("/posts/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = posts.findIndex((p) => p.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Post not found" });
    }

    posts.splice(index, 1);
    res.json({ message: "Post deleted" });
});

// 6. Read comments for a post
app.get("/posts/:id/comments", (req, res) => {
    const id = Number(req.params.id);
    const post = posts.find((p) => p.id === id);

    if (!post) {
        return res.status(404).json({ message: "Post not found" });
    }

    res.json(post.comments);
});

// 7. Add a comment to a post
app.post("/posts/:id/comments", (req, res) => {
    const id = Number(req.params.id);
    const post = posts.find((p) => p.id === id);

    if (!post) {
        return res.status(404).json({ message: "Post not found" });
    }

    const textComment = req.body.comment || req.body.content;
    const newComment = {
        id: nextCommentId++,
        comment: textComment,
        content: textComment
    };

    post.comments.push(newComment);
    res.status(201).json(newComment);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});