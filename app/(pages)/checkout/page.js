import PageLayout from "../../components/PageLayout/PageLayout";
import "./Checkout.css";

export default function CheckoutPage() {
    return (
        <PageLayout>
            <section className="avchk_shell">
                <div className="universal_container">
                    <h1 className="avchk_title">Checkout</h1>

                    <div className="avchk_grid">
                        <form className="avchk_form">
                            <h3>Shipping Information</h3>

                            <div className="avchk_row">
                                <input type="text" placeholder="First Name" />
                                <input type="text" placeholder="Last Name" />
                            </div>

                            <input type="email" placeholder="Email" />
                            <input type="text" placeholder="Address" />

                            <div className="avchk_row">
                                <input type="text" placeholder="City" />
                                <input type="text" placeholder="Postal Code" />
                            </div>

                            <input type="text" placeholder="Phone Number" />

                            <h3>Payment</h3>
                            <input type="text" placeholder="Card Number" />

                            <div className="avchk_row">
                                <input type="text" placeholder="MM / YY" />
                                <input type="text" placeholder="CVC" />
                            </div>

                            <button type="submit" className="avchk_submit">
                                Place Order
                            </button>
                        </form>

                        <div className="avchk_summary">
                            <h3>Order Summary</h3>
                            <p>2 items — $325</p>
                            <p>Shipping: Free</p>
                            <p className="avchk_total">Total: $325</p>
                        </div>
                    </div>
                </div>
            </section>
        </PageLayout>
    );
}