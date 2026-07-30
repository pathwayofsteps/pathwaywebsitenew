import { useRef, useState, type FormEvent } from "react";
import { ActionButton, Badge, TextLink } from "./PathwayDesignFoundation";
import {
  PATHWAY_CONTACT_EMAIL,
  contactTopics,
  deliverContactMessage,
  formatContactMessage,
  preferredContactLabels,
  type ContactMessage,
  type PreferredContact,
} from "../pathwayContact";

type FieldName = "name" | "email" | "message";

type PathwayContactFormProps = {
  /** Anchor target, so other pages can deep-link straight to the form. */
  id?: string;
  eyebrow?: string;
  heading?: string;
  intro?: string;
  defaultTopic?: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const formStyles = `
  .pathway-contact-layout {
    display: grid;
    grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
    gap: clamp(1.75rem, 4vw, 3rem);
    align-items: start;
  }

  .pathway-contact-intro {
    display: grid;
    gap: 1rem;
    justify-items: start;
  }

  .pathway-contact-urgent {
    display: grid;
    gap: 0.4rem;
    padding: 1rem 1.15rem;
    border-left: 6px solid var(--color-accent);
    background: var(--color-primary-dark);
  }

  .pathway-contact-urgent-title {
    margin: 0;
    color: #ffffff;
    font-family: var(--font-display);
    font-size: 1rem;
    font-weight: 700;
  }

  .pathway-contact-urgent-body {
    margin: 0;
    color: rgba(255, 255, 255, 0.85);
    font-size: 0.9375rem;
    line-height: 1.55;
  }

  .pathway-contact-urgent-body a {
    color: #ffffff;
    font-weight: 700;
    text-decoration: underline;
    text-underline-offset: 0.16em;
  }

  .pathway-contact-form {
    display: grid;
    gap: 1.1rem;
    padding: clamp(1.35rem, 3vw, 2rem);
    border: 1px solid var(--color-border);
    border-top: 4px solid var(--color-primary);
    background: #ffffff;
  }

  .pathway-contact-row {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.1rem;
  }

  .pathway-field {
    display: grid;
    gap: 0.35rem;
  }

  .pathway-field-label {
    color: var(--color-heading);
    font-family: var(--font-display);
    font-size: 0.9375rem;
    font-weight: 700;
  }

  .pathway-field-optional {
    color: var(--color-text-muted);
    font-weight: 500;
  }

  .pathway-field-input,
  .pathway-field-select,
  .pathway-field-textarea {
    width: 100%;
    min-height: 3rem;
    padding: 0.7rem 0.85rem;
    border: 1px solid var(--color-border-strong);
    border-radius: 0;
    background: #ffffff;
    color: var(--color-text);
    font-family: var(--font-body);
    font-size: 1rem;
    line-height: 1.5;
  }

  .pathway-field-textarea {
    min-height: 9rem;
    resize: vertical;
  }

  .pathway-field-input:focus-visible,
  .pathway-field-select:focus-visible,
  .pathway-field-textarea:focus-visible {
    outline: 3px solid var(--color-accent);
    outline-offset: 1px;
  }

  .pathway-field-invalid .pathway-field-input,
  .pathway-field-invalid .pathway-field-select,
  .pathway-field-invalid .pathway-field-textarea {
    border-color: #b3261e;
    border-width: 2px;
  }

  .pathway-field-error {
    margin: 0;
    color: #b3261e;
    font-size: 0.875rem;
    font-weight: 600;
    line-height: 1.45;
  }

  .pathway-field-hint {
    margin: 0;
    color: var(--color-text-muted);
    font-size: 0.875rem;
    line-height: 1.45;
  }

  .pathway-radio-set {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin: 0;
    padding: 0;
    border: 0;
  }

  .pathway-radio-legend {
    padding: 0;
    margin-bottom: 0.35rem;
    color: var(--color-heading);
    font-family: var(--font-display);
    font-size: 0.9375rem;
    font-weight: 700;
  }

  .pathway-radio {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.55rem 0.85rem;
    border: 1px solid var(--color-border-strong);
    background: #ffffff;
    font-size: 0.9375rem;
    cursor: pointer;
  }

  .pathway-radio:has(input:checked) {
    border-color: var(--color-primary);
    background: var(--color-primary-soft);
    font-weight: 600;
  }

  .pathway-radio:has(input:focus-visible) {
    outline: 3px solid var(--color-accent);
    outline-offset: 1px;
  }

  .pathway-contact-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem;
  }

  .pathway-contact-note {
    margin: 0;
    color: var(--color-text-muted);
    font-size: 0.875rem;
    line-height: 1.5;
  }

  /* ---- Confirmation state ---- */
  .pathway-contact-done {
    display: grid;
    gap: 1rem;
    justify-items: start;
    padding: clamp(1.5rem, 3vw, 2rem);
    border: 1px solid var(--color-border);
    border-top: 4px solid var(--color-accent);
    background: #ffffff;
  }

  .pathway-contact-done-copy {
    margin: 0;
    max-width: 54ch;
  }

  .pathway-contact-copybox {
    width: 100%;
    padding: 0.9rem 1rem;
    border: 1px solid var(--color-border);
    background: var(--color-surface-soft);
    color: var(--color-text);
    font-family: ui-monospace, "SF Mono", "SFMono-Regular", monospace;
    font-size: 0.85rem;
    line-height: 1.6;
    white-space: pre-wrap;
    max-height: 14rem;
    overflow: auto;
  }

  @media (max-width: 900px) {
    .pathway-contact-layout {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 560px) {
    .pathway-contact-row {
      grid-template-columns: 1fr;
    }
  }
`;

const emptyErrors: Record<FieldName, string | null> = {
  name: null,
  email: null,
  message: null,
};

export function PathwayContactForm({
  id = "contact",
  eyebrow = "Contact Pathway",
  heading = "Leave us a message",
  intro = "Tell us where you are and what you need. A mentor reads every message and replies — you do not need to have it all figured out before you write.",
  defaultTopic = "",
}: PathwayContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState(defaultTopic);
  const [message, setMessage] = useState("");
  const [preferredContact, setPreferredContact] =
    useState<PreferredContact>("email");
  const [errors, setErrors] = useState(emptyErrors);
  const [submitted, setSubmitted] = useState<ContactMessage | null>(null);
  const [copied, setCopied] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  function validate() {
    const next: Record<FieldName, string | null> = {
      name: name.trim() ? null : "Please tell us your name.",
      email: !email.trim()
        ? "Please add an email so we can reply."
        : emailPattern.test(email.trim())
          ? null
          : "That email address does not look right.",
      message: message.trim()
        ? null
        : "Please write a short message so we know how to help.",
    };

    setErrors(next);
    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const result = validate();
    const firstInvalid = (["name", "email", "message"] as FieldName[]).find(
      (field) => result[field],
    );

    if (firstInvalid) {
      const refs = {
        name: nameRef,
        email: emailRef,
        message: messageRef,
      } as const;
      refs[firstInvalid].current?.focus();
      return;
    }

    const payload: ContactMessage = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      preferredContact,
      topic,
      message: message.trim(),
    };

    await deliverContactMessage(payload);
    setSubmitted(payload);
  }

  async function handleCopy() {
    if (!submitted) return;

    try {
      await navigator.clipboard.writeText(formatContactMessage(submitted));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      className="section-space"
      aria-labelledby={`${id}-title`}
      id={id}
    >
      <style>{formStyles}</style>

      <div className="section-panel">
        <div className="pathway-contact-layout">
          <div className="pathway-contact-intro">
            <Badge>{eyebrow}</Badge>
            <h2 id={`${id}-title`} className="heading-lg">
              {heading}
            </h2>
            <p className="body-md">{intro}</p>

            <div className="pathway-contact-urgent">
              <p className="pathway-contact-urgent-title">
                Need help right now?
              </p>
              <p className="pathway-contact-urgent-body">
                This form is not monitored around the clock. If you are in
                crisis, call or text <a href="tel:988">988</a>, text HOME to{" "}
                <a href="sms:741741?body=HOME">741741</a>, or call{" "}
                <a href="tel:911">911</a> if you are in immediate danger.
              </p>
            </div>

            <p className="body-sm">
              You can also email us directly at{" "}
              <TextLink href={`mailto:${PATHWAY_CONTACT_EMAIL}`}>
                {PATHWAY_CONTACT_EMAIL}
              </TextLink>
              .
            </p>
          </div>

          {submitted ? (
            <div className="pathway-contact-done" id={`${id}-confirmation`}>
              <h3 className="heading-md">Your email app should have opened</h3>
              <p className="body-md pathway-contact-done-copy">
                Thanks, {submitted.name}. We filled in your message and
                addressed it to {PATHWAY_CONTACT_EMAIL} — press send in your
                email app to finish. Nothing has reached us until you do.
              </p>
              <p className="body-sm pathway-contact-done-copy">
                If nothing opened, copy your message below and email it to us
                instead.
              </p>

              <pre className="pathway-contact-copybox">
                {formatContactMessage(submitted)}
              </pre>

              <div className="pathway-contact-actions">
                <ActionButton onClick={handleCopy} variant="secondary">
                  {copied ? "Copied" : "Copy message"}
                </ActionButton>
                <ActionButton
                  onClick={() => {
                    setSubmitted(null);
                    setCopied(false);
                  }}
                  variant="secondary"
                >
                  Edit and resend
                </ActionButton>
              </div>

              <p aria-live="polite" className="pathway-contact-note">
                {copied ? "Message copied to your clipboard." : ""}
              </p>
            </div>
          ) : (
            <form className="pathway-contact-form" noValidate onSubmit={handleSubmit}>
              <div className="pathway-contact-row">
                <div
                  className={
                    errors.name ? "pathway-field pathway-field-invalid" : "pathway-field"
                  }
                >
                  <label className="pathway-field-label" htmlFor={`${id}-name`}>
                    Your name
                  </label>
                  <input
                    aria-describedby={errors.name ? `${id}-name-error` : undefined}
                    aria-invalid={errors.name ? true : undefined}
                    autoComplete="name"
                    className="pathway-field-input"
                    id={`${id}-name`}
                    name="name"
                    onChange={(event) => setName(event.target.value)}
                    ref={nameRef}
                    value={name}
                  />
                  {errors.name ? (
                    <p className="pathway-field-error" id={`${id}-name-error`}>
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div
                  className={
                    errors.email ? "pathway-field pathway-field-invalid" : "pathway-field"
                  }
                >
                  <label className="pathway-field-label" htmlFor={`${id}-email`}>
                    Email
                  </label>
                  <input
                    aria-describedby={errors.email ? `${id}-email-error` : undefined}
                    aria-invalid={errors.email ? true : undefined}
                    autoComplete="email"
                    className="pathway-field-input"
                    id={`${id}-email`}
                    inputMode="email"
                    name="email"
                    onChange={(event) => setEmail(event.target.value)}
                    ref={emailRef}
                    type="email"
                    value={email}
                  />
                  {errors.email ? (
                    <p className="pathway-field-error" id={`${id}-email-error`}>
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="pathway-contact-row">
                <div className="pathway-field">
                  <label className="pathway-field-label" htmlFor={`${id}-phone`}>
                    Phone <span className="pathway-field-optional">(optional)</span>
                  </label>
                  <input
                    autoComplete="tel"
                    className="pathway-field-input"
                    id={`${id}-phone`}
                    inputMode="tel"
                    name="phone"
                    onChange={(event) => setPhone(event.target.value)}
                    type="tel"
                    value={phone}
                  />
                </div>

                <div className="pathway-field">
                  <label className="pathway-field-label" htmlFor={`${id}-topic`}>
                    What do you need help with?
                  </label>
                  <select
                    className="pathway-field-select"
                    id={`${id}-topic`}
                    name="topic"
                    onChange={(event) => setTopic(event.target.value)}
                    value={topic}
                  >
                    <option value="">Choose one — or leave this blank</option>
                    {contactTopics.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <fieldset className="pathway-field">
                <legend className="pathway-radio-legend">
                  Best way to reach you
                </legend>
                <div className="pathway-radio-set">
                  {(
                    Object.keys(preferredContactLabels) as PreferredContact[]
                  ).map((option) => (
                    <label className="pathway-radio" key={option}>
                      <input
                        checked={preferredContact === option}
                        name={`${id}-preferred-contact`}
                        onChange={() => setPreferredContact(option)}
                        type="radio"
                        value={option}
                      />
                      {preferredContactLabels[option]}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div
                className={
                  errors.message
                    ? "pathway-field pathway-field-invalid"
                    : "pathway-field"
                }
              >
                <label className="pathway-field-label" htmlFor={`${id}-message`}>
                  Your message
                </label>
                <textarea
                  aria-describedby={
                    errors.message ? `${id}-message-error` : `${id}-message-hint`
                  }
                  aria-invalid={errors.message ? true : undefined}
                  className="pathway-field-textarea"
                  id={`${id}-message`}
                  name="message"
                  onChange={(event) => setMessage(event.target.value)}
                  ref={messageRef}
                  value={message}
                />
                {errors.message ? (
                  <p className="pathway-field-error" id={`${id}-message-error`}>
                    {errors.message}
                  </p>
                ) : (
                  <p className="pathway-field-hint" id={`${id}-message-hint`}>
                    Share as much or as little as you want. There are no wrong
                    answers here.
                  </p>
                )}
              </div>

              <div className="pathway-contact-actions">
                <ActionButton type="submit">Send message</ActionButton>
                <p className="pathway-contact-note">
                  We never share your details with anyone outside Pathway.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
