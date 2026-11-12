import { useForm, ValidationError } from "@formspree/react";

export default function Contact() {
  const [state, handleSubmit] = useForm("meqvrnde");

  return (
    <section id="contact" className="shell contact" aria-labelledby="contact-heading">
      <div>
        <h2 id="contact-heading">Get in touch</h2>
        <p>Have a role or project in mind? Tell me a bit about what you’re working on.</p>
      </div>
      <div>
        <div role="status" className={state.succeeded ? "form-success" : "visually-hidden"}>
          {state.succeeded && "Thanks for your message! Please allow 1–3 business days for a reply."}
        </div>
        {!state.succeeded && (
          <form method="POST" onSubmit={handleSubmit} className="contact-form">
            <div className="contact-form__fields">
              <div>
                <label htmlFor="userEmail">Email address</label>
                <input id="userEmail" type="email" name="email" autoComplete="email" required />
                <ValidationError prefix="Email" field="email" errors={state.errors} />
              </div>
              <div>
                <label htmlFor="userPhone">Phone <span>(optional)</span></label>
                <input id="userPhone" type="tel" name="phone" autoComplete="tel" />
                <ValidationError prefix="Phone" field="phone" errors={state.errors} />
              </div>
            </div>
            <div>
              <label htmlFor="yourMessage">Message</label>
              <textarea id="yourMessage" name="message" rows="5" required />
              <ValidationError prefix="Message" field="message" errors={state.errors} />
            </div>
            <div className="contact-form__actions">
              <button className="button button--primary" type="submit" disabled={state.submitting}>
                {state.submitting ? "Sending…" : "Send message"} <span className="arrow-up-right" aria-hidden="true" />
              </button>
              <button className="text-link" type="reset" disabled={state.submitting}>Reset</button>
            </div>
            <div role="alert"><ValidationError errors={state.errors} /></div>
          </form>
        )}
      </div>
    </section>
  );
}
