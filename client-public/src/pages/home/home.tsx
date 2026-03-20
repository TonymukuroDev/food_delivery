import { component$ } from "@builder.io/qwik";
import './home.scss';
import Header from "~/components/header/header";

const HomePage = component$(() => {
    return (
        <div class="home">
            <Header/>
        </div>
    )
})


export default HomePage;