import { Router } from 'express';
import transporter, { isMailerConfigured } from '../utils/mailer.js';
import { newsletterRateLimit } from '../middleware/contact-rate-limit.js';
import logger from '../utils/logger.js';
import { storeNewsletterSubscription } from '../utils/newsletter-db.js';

const router = Router();
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const escapeHtml = (value) => String(value)
	.replace(/&/g, '&amp;')
	.replace(/</g, '&lt;')
	.replace(/>/g, '&gt;')
	.replace(/"/g, '&quot;')
	.replace(/'/g, '&#039;');

router.post('/', newsletterRateLimit, async (req, res) => {
	const payload = req.body && typeof req.body === 'object' ? req.body : {};
	const email = typeof payload.email === 'string'
		? payload.email.replace(/<[^>]*>/g, '').replace(/[\r\n]/g, '').trim()
		: '';
	const consent = payload.consent === true;

	if (payload._hp_website) {
		return res.status(400).json({ error: 'Please review your submission and try again.' });
	}
	if (!EMAIL_RE.test(email) || email.length > 254) {
		return res.status(400).json({ error: 'A valid email address is required.' });
	}
	if (!consent) {
		return res.status(400).json({ error: 'Subscription consent is required.' });
	}
	try {
		if (!storeNewsletterSubscription(email)) {
			return res.status(500).json({
				error: 'We could not store the subscription request.',
			});
		}
	} catch (err) {
		logger.error('Newsletter subscription database write failed:', err);
		return res.status(500).json({
			error: 'We could not store the subscription request. Please try again later.',
		});
	}

	if (!isMailerConfigured || !transporter) {
		logger.info(`Newsletter subscription stored for ${email}; SMTP is not configured`);
		return res.status(200).json({
			success: true,
			stored: true,
			emailDelivery: 'disabled',
			message: 'Subscription saved. Email delivery is not configured.',
		});
	}

	try {
		const smtpUser = process.env.SMTP_USER;
		const mailTo = process.env.MAIL_TO;
		await transporter.sendMail({
			from: `"Logicward Website" <${smtpUser}>`,
			to: mailTo,
			replyTo: email,
			subject: 'New newsletter subscription request',
			text: `A visitor requested newsletter updates.\n\nEmail: ${email}\nConsent: confirmed\n`,
			html: `<p>A visitor requested newsletter updates.</p><p><strong>Email:</strong> ${escapeHtml(email)}</p><p><strong>Consent:</strong> confirmed</p>`,
		});

		await transporter.sendMail({
			from: `"Logicward" <${smtpUser}>`,
			to: email,
			subject: 'Logicward newsletter subscription',
			text: 'We received your request to receive Logicward updates. This confirmation does not add you to any third-party list until an approved mailing system processes the request.',
		});

		logger.info(`Newsletter subscription email sent for ${email}`);
		return res.status(200).json({ success: true });
	} catch (err) {
		logger.error('Newsletter subscription email delivery failed:', err);
		return res.status(200).json({
			success: true,
			stored: true,
			emailDelivery: 'failed',
			message: 'Subscription saved, but the confirmation email could not be sent.',
		});
	}
});

export default router;
