import "bootstrap/dist/css/bootstrap.min.css";
import { Container } from "react-bootstrap";

const Header = () => {

    return (
        <>
            <Container>
                <nav className="py-2 px-3 bg-white text-danger">
                    <h1 className="head1 text-xl font-bold"> <span className="text-primary">Buy</span>Zone</h1>
                </nav>
            </Container>

        </>
    )
}

export default Header;