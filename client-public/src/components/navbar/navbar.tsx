import { component$, Signal, useSignal } from "@builder.io/qwik";
import { Link } from "@builder.io/qwik-city";
import { assets } from "~/assets/assets";
import './navbar.scss';

interface NavbarPropsInterface {
    showLogin: Signal<boolean>
}
const Navbar = component$(({showLogin}: NavbarPropsInterface) => {

    const token = useSignal<string | null>(null);
    const menuItem = useSignal<'home' | 'menu' | 'mobile-app' | 'contact-us'>('home');
    return (
        <div class="navbar">
            <Link href="/">
            <img src={assets.logo} alt="" class="logo" /></Link>
            <ul class="navbar-menu">
                <li onClick$={() => menuItem.value = "home"} class={menuItem.value === 'home' ? 'active' : ''}><Link href="/" >home</Link></li>
                <li onClick$={() => menuItem.value = "menu"} class={menuItem.value === 'menu' ? 'active' : ''}><a href="#explore-menu" >menu</a></li>
                <li onClick$={() => menuItem.value = "mobile-app"} class={menuItem.value === 'mobile-app' ? 'active': ''}><a href="#app-download" >mobile app</a></li>
                <li onClick$={() => menuItem.value = "contact-us"} class={menuItem.value === 'contact-us' ? 'active' : ''}><a href="#footer" >contact us</a></li>
            </ul>

            <div class="navbar-right">
                <img src={assets.search_icon} alt="" />
                <div class="navbar-search-icon">
                    <Link href="/cart">
                        <img src={assets.basket_icon} alt="" />
                    </Link>
                    <div class="dot"></div>
                </div>
                {
                    !token.value ?
                    (
                        <button onClick$={() => showLogin.value = true}>signin</button>
                    ) : 
                    (
                        <div class="navbar-profile">
                            <img src={assets.profile_icon} alt="Photo of User" />
                            <ul class="nav-profile-dropdown">
                                <li>
                                    <img src={assets.bag_icon} alt="" />
                                    <p>Orders</p>
                                </li>
                                <br />
                                <li>
                                    <img src={assets.logout_icon} alt="" />
                                    <p>Logout</p>
                                </li>
                            </ul>
                        </div>
                    )
                }
            </div>
        </div>
    )
})


export default Navbar;