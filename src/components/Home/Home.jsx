import { Outlet, useNavigation } from "react-router-dom";
import Header from "../Header/Header";

const Home = () => {
    const navigation = useNavigation();
    return (
        <div>

            <h3>This is the home component</h3>
            <Header></Header>
            {
                navigation.state === "loading" ? <p>Loading...</p> : <Outlet></Outlet>
            }
            
        </div>
    );
};

export default Home;