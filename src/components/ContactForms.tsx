'use client';

import { FormEvent, useState } from 'react';

export function VisitEnquiryForm() {
  const [statusHtml, setStatusHtml] = useState('');
  const [errorText, setErrorText] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const getVal = (field: string) =>
      (form.elements.namedItem(field) as HTMLInputElement | HTMLTextAreaElement)?.value.trim() ||
      '';

    const name = getVal('name');
    const email = getVal('email');
    const phone = getVal('phone');
    const req = getVal('req');

    if (!name || !phone) {
      setStatusHtml('');
      setErrorText('Please enter your name and contact number.');
      return;
    }

    setErrorText('');
    const message =
      `Hello Drushika Real Estate, I would like to book a site visit.\n` +
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Contact Number: ${phone}\n` +
      `Requirement: ${req}`;

    window.open(
      `https://wa.me/919111928668?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener'
    );

    setStatusHtml(
      `mailto:info@drushikarealestate.com?subject=Site%20visit%20enquiry&body=${encodeURIComponent(
        message
      )}`
    );
  };

  return (
    <form id="form" noValidate onSubmit={handleSubmit}>
      <h4>Book a site visit</h4>
      <label className="sr-only" htmlFor="visit-name">
        Name
      </label>
      <input id="visit-name" name="name" required placeholder="Name" autoComplete="name" />
      <label className="sr-only" htmlFor="visit-email">
        Email
      </label>
      <input
        id="visit-email"
        name="email"
        type="email"
        placeholder="Email"
        autoComplete="email"
      />
      <label className="sr-only" htmlFor="visit-phone">
        Contact Number
      </label>
      <input
        id="visit-phone"
        name="phone"
        type="tel"
        required
        placeholder="Contact Number"
        autoComplete="tel"
      />
      <label className="sr-only" htmlFor="visit-req">
        Your Requirement
      </label>
      <textarea id="visit-req" name="req" rows={3} placeholder="Your Requirement" />
      <button className="solid" type="submit">
        Send enquiry
      </button>
      <em id="ok" role="status" aria-live="polite">
        {errorText}
        {statusHtml && (
          <>
            Opening WhatsApp… or{' '}
            <a className="ul" href={statusHtml}>
              send by email
            </a>
            .
          </>
        )}
      </em>
    </form>
  );
}

export function SubscribeForm() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const input = event.currentTarget.elements[0] as HTMLInputElement | undefined;
    const emailVal = input?.value.trim() || '';
    if (!emailVal) return;
    window.location.href = `mailto:info@drushikarealestate.com?subject=Subscribe&body=${encodeURIComponent(
      `Please subscribe: ${emailVal}`
    )}`;
  };

  return (
    <form className="sub" id="sub" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="sub-email">
        Subscribe email
      </label>
      <input
        id="sub-email"
        type="email"
        required
        placeholder="Subscribe: your email"
        autoComplete="email"
      />
      <button type="submit" aria-label="Subscribe via email">
        →
      </button>
    </form>
  );
}
