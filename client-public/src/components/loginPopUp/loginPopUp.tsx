import { component$, Signal, useSignal, QRL, $ } from "@builder.io/qwik";
import './loginPopUp.scss';
import {SubmitHandler, useForm, zodForm$} from '@modular-forms/qwik'
import { AuthFormType, AuthSchema } from "./types/loginPopUp";
import { assets } from "~/assets/assets";
interface LoginPopUpPropsInterface {
    showLogin: Signal<boolean>;
}

const LoginPopUp = component$(({showLogin}: LoginPopUpPropsInterface) => {

    const [authForm, {Form, Field}] = useForm<AuthFormType>({
        loader: {
           value: {
            name: '',
            email: '',
            password: ''
           } 
        },
        validate: zodForm$(AuthSchema)
    });

    const currState = useSignal<'Login' | 'Sign Up'>('Login')

    const onSubmitHandler: QRL<SubmitHandler<AuthFormType>> = $((values, event) => {
        event.preventDefault();
        console.log(values);
        
    })
    return (
        <div class="login-popup">
            <Form onSubmit$={onSubmitHandler} class="login-popup-container">
                <div class="login-popup-title">
                    <h2>{currState.value}</h2>
                    <img onClick$={() => showLogin.value = false} src={assets.cross_icon} alt="" />
                </div>
                    <div class="login-popup-inputs">
                        <Field name="name">
                            {
                                (field, props) => (
                                    <>
                                        {
                                            currState.value === 'Login' ?
                                            <></> :
                                            <input {...props} type="text" value={field.value} placeholder="Your name"/>
                                        }

                                    </>
                                )
                            }

                        </Field>
                        <Field name="email">
                            {
                                (field, props) => (
                                    <input {...props} type="email" value={field.value} placeholder="Your email" />
                                )
                            }
                        </Field>
                        <Field name="password">
                            {
                                (field, props) => (
                                    <input {...props} type="password" value={field.value} placeholder="Password" />
                                )
                            }
                        </Field>
                    </div>
                    <button type="submit">
                        {
                            currState.value === "Sign Up" ?
                            "Create account":
                            "Log in" 
                        }
                    </button>
                    <div class="login-popup-condition">
                        <input type="checkbox" required />
                        <p>By continuing, I agree to the terms of use & privacy policy.</p>
                    </div>
                    {
                        currState.value === "Login" ?
                        <p>Create a new account? <span onClick$={() => currState.value = "Sign Up" }>Click here</span></p>:
                        <p>Already have an account? <span onClick$={() => currState.value = "Login"}>Login here</span></p>
                    }
            </Form>
        </div>
    )
})

export default LoginPopUp;