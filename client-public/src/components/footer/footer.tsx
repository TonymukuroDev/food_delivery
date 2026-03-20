import { component$ } from "@builder.io/qwik";
import { assets } from "~/assets/assets";
import './footer.scss'

const Footer = component$(() => {
    return (
        <div class="footer" id="footer">
            <div class="footer-content">
                <div class="footer-content-left">
                    <img src={assets.logo} alt="" />
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla vel diam eget lectus laoreet semper vel sit amet nulla.</p>
                    <div class="footer-social-icons">
                        <img src={assets.facebook_icon} alt="" />
                        <img src={assets.twitter_icon} alt="" />
                        <img src={assets.linkedin_icon} alt="" />
                    </div>
                </div>
                <div class="footer-content-center">
                    <h2>COMPANY</h2>
                    <ul>
                        <li>Home</li>
                        <li>About Us</li>
                        <li>Delivery</li>
                        <li>Privacy Policy</li>
                    </ul>
                </div>
                <div class="footer-content-right">
                    <h2>GET IN TOUCH</h2>
                    <ul>
                        <li>+7-951-534-59-87</li>
                        <li>contact@tomato.com</li>
                    </ul>
                </div>
            </div>
            <hr />
            <p class="footer-copyright" >Copyright 2024 Tomato.com - All Right Reserved.</p>
        </div>
    )
})

export default Footer;