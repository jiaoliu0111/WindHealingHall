import { FormEvent, useState } from 'react';

export default function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <form className="newsletter-form" onSubmit={handleSubmit}>
      <label htmlFor="newsletter-email">每周收到一封乡野疗愈信</label>
      <div>
        <input id="newsletter-email" type="email" placeholder="you@example.com" required />
        <button type="submit">订阅</button>
      </div>
      {submitted ? <p role="status">已记录，愿这一周轻一点。</p> : null}
    </form>
  );
}
