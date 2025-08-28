import { useLoaderData, useNavigate } from "react-router-dom";


const PostDetails = () => {
    //navigate go back
    const navigate = useNavigate();
    const ClickedGoBack =()=>{
        navigate(-1)
    }

    const postDetails = useLoaderData();
    const {id ,title, body} = postDetails;
    return (
        <div>
            <h3>PostId : {id}</h3>
            <h4>{title}</h4>
            <p>{body}</p>
            <button onClick={ClickedGoBack}>Go Back</button>
        </div>
    );
};

export default PostDetails;