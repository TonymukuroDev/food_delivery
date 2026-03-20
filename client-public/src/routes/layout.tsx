import { component$, Slot, useSignal } from "@builder.io/qwik";
import Footer from "~/components/footer/footer";
import LoginPopUp from "~/components/loginPopUp/loginPopUp";
import Navbar from "~/components/navbar/navbar";


export default component$(() => {
    const showLogin = useSignal(false)
    return (
        <>
            {
                showLogin.value ? 
                    <LoginPopUp showLogin={showLogin}/>
                    :
                    <></>
                
            }
            <div class="app">
                <Navbar showLogin={showLogin}/>
                <Slot/>
            </div>
            <Footer/>
        </>
    )
})