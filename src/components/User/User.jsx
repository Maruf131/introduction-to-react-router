import { Link } from "react-router-dom";

const User = ({user}) => {
    const {name, email, phone} = user;
    const userStyle ={
        border: '2px solid yellow',
        padding: '10px',
        borderRadius: '20px', 

    }
    return (
        <div style={userStyle}>
            <h3>Name: {name}</h3>
            <h4>Email: {email}</h4>
            <h5>Phone: {phone}</h5>
            <Link to={`/user/${user.id}`}>User Detail</Link>
        </div>
    );
};

export default User;