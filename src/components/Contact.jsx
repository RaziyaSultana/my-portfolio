import React from "react";
import ContactForm from "./ContactForm";


// Contact.js
export default function Contact() {
    return (
        <section id="contact"
                 className="my-40 align-center max-w-5xl mx-auto p-3">
            <h2 className="text-5xl font-bold text-stone-500 text-center">
                Contact
            </h2>
            <ContactForm />
        </section>
    );
}