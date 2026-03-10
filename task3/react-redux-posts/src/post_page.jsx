import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setPosts } from "./postSlice";
import PostForm from "./PostForm";

function PostPage() {

    const dispatch = useDispatch();
    const posts = useSelector(state => state.posts.posts);

    useEffect(() => {
        async function getPosts() {

            const res = await fetch("https://jsonplaceholder.typicode.com/posts");
            const data = await res.json();
            console.log(data);
            dispatch(setPosts(data));

        }

        getPosts();

    }, [dispatch]);

    return (
        <>
            <PostForm />
            <ul>
                {posts.map(post => (
                    <li key={post.id}>
                        <h3>{post.title}</h3>
                        <p>{post.body}</p>

                    </li>
                ))}
            </ul>
        </>
    );
}

export default PostPage;