import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark, faLock, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { useActionState } from "react";
import "../styles/auth.css";
import Button from '../../../components/ui/Button';
import { useToggleNavbarUtilsHook } from '../../../hooks/useToggle/useToggleNavbarUtils';
import { useToggleAlertHook } from '../../../hooks/useToggle/useToggleAlert';
import { useLogin } from "../hooks/useAuthQueries";

function LogIn() {
    const { toggleFormFunc, toggleDisplayFormFunc } = useToggleNavbarUtilsHook();
    const { setMessage, setType, setShowAlert } = useToggleAlertHook();
    const { mutateAsync: loginFunc } = useLogin();

    const [state, formAction, isPending] = useActionState(
        async (_prev: { error: boolean }, formData: FormData) => {
            const email = formData.get("email");
            const password = formData.get("password");
            try {
                const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
                if (!email || !password)
                    return { error: true }

                if (email === "" || password === "" || !emailRegex.test(String(email))) {
                    return { error: true };
                }
                const result = await loginFunc({ email: String(email), password: String(password) });
                if (!result) {
                    return { error: true };
                }
                toggleDisplayFormFunc();
                setMessage("Login successful!");
                setType("success");
                setShowAlert(true);
                return { error: false };
            } catch {
                return { error: true };
            }
        },
        { error: false }
    );

    return (
        <div className="login-modal-overlay" id="login-content">
            <div className="login-modal-card">
                <button
                    type="button"
                    className="auth-close-btn"
                    onClick={() => toggleDisplayFormFunc()}
                >
                    <FontAwesomeIcon icon={faXmark} />
                </button>

                <div className="auth-header">
                    <h3>Welcome Back</h3>
                    <p>Access your JesterTech account & orders</p>
                </div>

                <form className="login__form" action={formAction}>
                    <div className="login__group">
                        <div className="auth-field">
                            <label htmlFor="login-email" className="login__label">Email Address</label>
                            <div className="input-icon-wrapper">
                                <input
                                    type="email"
                                    placeholder="name@example.com"
                                    id="login-email"
                                    className="login__input"
                                    name="email"
                                    required
                                />
                                <FontAwesomeIcon icon={faEnvelope} className="input-side-icon" />
                            </div>
                        </div>

                        <div className="auth-field">
                            <label htmlFor="login-pass" className="login__label">Password</label>
                            <div className="input-icon-wrapper">
                                <input
                                    type="password"
                                    placeholder="Enter your password"
                                    id="login-pass"
                                    className="login__input"
                                    name="password"
                                    required
                                />
                                <FontAwesomeIcon icon={faLock} className="input-side-icon" />
                            </div>
                        </div>
                    </div>

                    {state.error && (
                        <div className="bad-info-banner">
                            <h5 className="badInfo">Invalid Credentials!</h5>
                        </div>
                    )}

                    <div className="auth-footer-actions">
                        <Button
                            type="submit"
                            className="login__button button"
                            disabled={isPending}
                        >
                            {isPending ? "Signing in…" : "Sign In"}
                        </Button>
                        <span className="login__signup">
                            Don't have an account? <span className="toggle-form" onClick={() => toggleFormFunc()}>Sign up</span>
                        </span>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default LogIn;