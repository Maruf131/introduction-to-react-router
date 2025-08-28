import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Post = ({post}) => {
    const {id ,title, body} = post;
    // use navigate
    const navigate =  useNavigate();
    const clickedNavigateButton =()=>{
        navigate(`/post/${id}`);
    }

      const PostStyle ={
        border: '2px solid yellow',
        padding: '10px',
        borderRadius: '20px', 

    }
    return (
        <div style={PostStyle}>
            <h4>{title}</h4>
            <p>{body}</p>
            <Link to={`/post/${id}`}>Post Details</Link>
            <button onClick={clickedNavigateButton}>Click Here</button>
        </div>
    );
};

export default Post;