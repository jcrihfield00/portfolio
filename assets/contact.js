// The visitor reviews and sends the draft in their own email application.
const form = document.forms.namedItem('contact');
const statusLine = form.querySelector('[role="status"]');

form.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = new FormData(form);
    const name = fields.get('name').trim().replace(/[\r\n]+/g, ' ');
    const email = fields.get('email').trim();
    const message = fields.get('message').trim().replace(/\r?\n/g, '\r\n');
    const subject = encodeURIComponent('Portfolio inquiry from ' + name);
    const body = encodeURIComponent(message + '\r\n\r\n' + name + '\r\n' + email);
    const recipient = form.getAttribute('action');

    statusLine.className = 'text-sm text-ink-soft';
    statusLine.textContent = 'Finish sending in your email app. If it didn’t open, copy your message and email ' +
        recipient.slice('mailto:'.length) + ' directly.';
    window.location.href = recipient + '?subject=' + subject + '&body=' + body;
});
