import { useState } from "react";
import { useDispatch } from "react-redux";
import { addPost } from "./postSlice";

function PostForm() {

    const dispatch = useDispatch();

    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        const newPost = {
            id: Date.now(),
            title: title,
            body: body,
            userId: 1
        };

        dispatch(addPost(newPost));

        setTitle("");
        setBody("");
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <br />
            <br />
            <textarea
                placeholder="Body"
                value={body}
                onChange={(e) => setBody(e.target.value)}
            />
            <br />
            <br />
            <button type="submit">Add Post</button>
        </form>
    );
}

export default PostForm;