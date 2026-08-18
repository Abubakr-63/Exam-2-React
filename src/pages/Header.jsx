import { Menu } from "@mui/icons-material"
import logo from "../assets/Frame 9.png"
import BasicButtons from "../components/Button"
import TemporaryDrawer from "../components/Drawer"
export default function Header(){
    return (
        <header className="container mx-auto flex justify-between p-5 items-center ">
            <img className="w-30" src={logo} alt="" />
            <nav className="md:flex hidden items-center gap-10">
                <p>About us</p>
                <p>Services</p>
                <p>Use Cases</p>
                <p>Pricing</p>
                <p>Blog</p>
            </nav>
            <div className="md:block hidden">
            <BasicButtons text={'Request a quote'} variant={'outlined'}/>
            </div>
            <div className="md:hidden block">
                <Menu/>
            </div>
        </header>
    )
}