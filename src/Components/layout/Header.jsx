import { Container, Nav, Navbar, Badge } from 'react-bootstrap';
import { NavLink } from 'react-router';
import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router-dom";
import SiteLogoImage from '../../assets/logo.svg';
import { BsCartFill } from "react-icons/bs";
import { useCart } from '../../context/CartContext';

const Header = () => {

    const { isAuthenticated, logout } = useAuth();
    const { cartCount, clearUserCart } = useCart();

    const navLinkStyles = ({ isActive }) => ({
        color: isActive ? "rgb(65 224 253)" : "#fff",
        fontWeight: isActive ? "bold" : "normal",
        padding: "5px 10px",
    });

    const handleLogout = () => {
        clearUserCart(); // ✅ cart cleared
        logout();        // ✅ auth cleared
    }

    return (
        <Navbar expand="lg" className="bg-body-tertiary" data-bs-theme="dark">
            <Container>
                <Navbar.Brand as={NavLink} to="/"><img className='sitelogo' src={SiteLogoImage} /></Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link as={NavLink} to="/" style={navLinkStyles}>Home</Nav.Link>
                        <Nav.Link as={NavLink} to="/posts" style={navLinkStyles}>Posts</Nav.Link>
                        <Nav.Link as={NavLink} to="/products" style={navLinkStyles}>Products</Nav.Link>
                        <Nav.Link as={NavLink} to="/recipes" style={navLinkStyles}>Recipies</Nav.Link>
                        {isAuthenticated ? (
                            <>
                                <Nav.Link as={NavLink} to="/dashboard" style={navLinkStyles}>Dashboard</Nav.Link>
                                <Nav.Link as={NavLink} onClick={handleLogout} style={{ fontWeight: 'Bold', padding: "5px 10px" }}>Logout</Nav.Link>
                            </>
                        ) : (
                            <Nav.Link as={NavLink} to="/login" style={navLinkStyles}>Login</Nav.Link>
                        )}
                        <Nav.Link as={Link} to="/cart">
                            <BsCartFill />
                            {cartCount > 0 && (
                                <Badge bg="danger" className="ms-1">
                                    {cartCount}
                                </Badge>
                            )}
                        </Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}

export default Header