import Footer from "./Footer"
import Header from "./Header"
import { CartProvider } from "../../context/CartContext"
const Layout = ({ children }) => {
    return (
        <>
            <CartProvider>
                <Header />
                {children}
                <Footer />
            </CartProvider>
        </>
    )
}

export default Layout