"use client";

import { calm } from "@components/Calm/Calm";
import {
  CheckCircleRounded,
  ContentCopyRounded,
  EmailOutlined,
  GitHub,
  LinkedIn,
  SendRounded,
  WhatsApp,
} from "@components/icons";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Reveal, Stagger, Title } from "@components/index";
import { site } from "@constants/site";
import s from "./ContactWithMe.module.css";

// What people may need, with an example of a message
const needs = [
  { name: "Business website", example: "Hi Najeeb, I run a clinic in Dubai and I need a website in two languages." },
  { name: "3D website", example: "Hi Najeeb, I sell perfume and I want a website that people can play with." },
  { name: "Web app", example: "Hi Najeeb, I have three shops and I need an app to keep track of the stock." },
  { name: "Something else", example: "Hi Najeeb, I have an idea and I want to know if you can build it." },
];

/** Types the example into the empty message field, letter by letter. */
const useTyping = (text: string) => {
  const field = useRef<HTMLTextAreaElement>(null);
  const seen = useInView(field, { once: true, margin: "0px 0px -60px 0px" });
  useEffect(() => {
    const box = field.current;
    if (!box || !seen) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      box.placeholder = text;
      return;
    }
    let letters = 0;
    const timer = setInterval(() => {
      box.placeholder = text.slice(0, ++letters);
      if (letters >= text.length) clearInterval(timer);
    }, 32);
    return () => clearInterval(timer);
  }, [seen, text]);
  return field;
};

const ContactWithMe = () => {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [copied, setCopied] = useState(false);
  const [need, setNeed] = useState(0);
  const message = useTyping(needs[need].example);

  const send = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    data.append("access_key", site.formKey);
    data.append("subject", `New message from ${data.get("name")}: ${data.get("need")}`);
    setState("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const result = await response.json();
      setState(result.success ? "sent" : "failed");
    } catch {
      setState("failed");
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section id="contact" className={s.contact}>
      <div className={`${s.panel} opens`}>
        <div>
          <Title>Contact me</Title>
          <Reveal delay={0.35}>
            <p className={s.lead}>Tell me what you want to build. Write here, or send me a message on WhatsApp.</p>
            <Stagger look="slide" className={s.ways}>
              <li>
                <a href={site.whatsapp} target="_blank" rel="noreferrer">
                  <WhatsApp /> <span>{site.phone}</span>
                </a>
              </li>
              <li className={s.email}>
                <a href={`mailto:${site.email}`}>
                  <EmailOutlined /> <span>{site.email}</span>
                </a>
                <button type="button" onClick={copy} aria-label="Copy the email address">
                  {copied ? "Copied" : <ContentCopyRounded />}
                </button>
              </li>
              <li>
                <a href={site.socials[0].href} target="_blank" rel="noreferrer">
                  <LinkedIn /> <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a href={site.socials[1].href} target="_blank" rel="noreferrer">
                  <GitHub /> <span>GitHub</span>
                </a>
              </li>
            </Stagger>
          </Reveal>
        </div>

        {/* The form unfolds like a letter */}
        <motion.div
          initial={{ opacity: 0, rotateX: -78, y: 30 }}
          whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -90px 0px" }}
          transition={{ type: "spring", stiffness: 58, damping: 13, opacity: { duration: 0.25 } }}
          style={{ transformPerspective: 1300, originY: 0 }}
        >
          {state === "sent" ? (
            <div className={`${s.form} ${s.sent}`} role="status">
              <SendRounded className={s.plane} aria-hidden="true" />
              <CheckCircleRounded />
              <h3>Your message is sent</h3>
              <p>Thank you. I will write back to your email address.</p>
              <button type="button" className="btn" onClick={() => setState("idle")}>
                Send another
              </button>
            </div>
          ) : (
            <Stagger as="form" className={s.form} onSubmit={send}>
              <fieldset>
                <legend>What do you need?</legend>
                <div className={s.needs}>
                  {needs.map(({ name }, index) => (
                    <label key={name}>
                      <input
                        type="radio"
                        name="need"
                        value={name}
                        checked={need === index}
                        onChange={() => setNeed(index)}
                      />
                      <span>{name}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className={s.pair}>
                <label>
                  Your name
                  <input type="text" name="name" autoComplete="name" required />
                </label>
                <label>
                  Your email
                  <input type="email" name="email" autoComplete="email" required />
                </label>
              </div>
              <label>
                Your message
                <textarea ref={message} name="message" rows={5} required />
              </label>
              <input
                type="checkbox"
                name="botcheck"
                className={s.trap}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              <button type="submit" className="btn" disabled={state === "sending"}>
                {state === "sending" ? "Sending…" : "Send message"} <SendRounded />
              </button>
              {state === "failed" && (
                <p className={s.error} role="alert">
                  The message was not sent. Please try again, or write to me on WhatsApp.
                </p>
              )}
            </Stagger>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default calm(ContactWithMe);
