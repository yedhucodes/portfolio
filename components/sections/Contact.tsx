"use client";

import { ArrowUpRight, Copy, Github, Mail, MessageCircle } from "lucide-react";
import { useState } from "react";

const email = "yedhukrishnantv64@gmail.com";
export default function Contact() {
  const [copy, setCopy] = useState("Copy email");
  const [draft, setDraft] = useState(false);
  return (
    <section id="contact" className="graph block">
      <div className="wrap split">
        <div>
          <h2>
            Let’s <span>talk.</span>
          </h2>
          <p>
            <a href={"mailto:" + email}>{email}</a>
          </p>
          <div className="actions">
            <button
              type="button"
              className="btn"
              aria-live="polite"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(email);
                  setCopy("Copied");
                } catch {
                  setCopy("Select email above");
                }
              }}
            >
              <Copy />
              {copy}
            </button>
            <a className="btn" href="https://wa.me/918078276836">
              <MessageCircle /> WhatsApp
            </a>
            <a className="btn" href="https://github.com/yedhucodes">
              <Github /> GitHub
            </a>
          </div>
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            const fields = new FormData(event.currentTarget);
            const body =
              fields.get("message") +
              "\n\n" +
              fields.get("name") +
              "\n" +
              fields.get("email");
            window.location.href =
              "mailto:" +
              email +
              "?subject=" +
              encodeURIComponent(String(fields.get("type"))) +
              "&body=" +
              encodeURIComponent(body);
            setDraft(true);
          }}
        >
          <label>
            Name
            <input name="name" autoComplete="name" required />
          </label>
          <label>
            Email
            <input type="email" name="email" autoComplete="email" required />
          </label>
          <label>
            Project type
            <select name="type">
              <option>Web application</option>
              <option>Automation</option>
              <option>Point of sale</option>
              <option>Hiring inquiry</option>
              <option>Other inquiry</option>
            </select>
          </label>
          <label>
            Message
            <textarea
              name="message"
              placeholder="What would you like to build?"
              rows={4}
              required
            />
          </label>
          <button className="btn primary">
            <Mail /> Open email draft <ArrowUpRight />
          </button>
          {draft && (
            <p role="status">
              Send the draft in your email app. You can also email me directly
              at {email}.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
