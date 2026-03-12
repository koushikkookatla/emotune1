import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
    try {
        const { name, email, message } = await request.json();

        if (!name || !email || !message) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        // Users need to configure these in their .env.local file.
        const host = process.env.SMTP_HOST || "smtp.gmail.com";
        const port = Number(process.env.SMTP_PORT) || 587;
        const user = process.env.SMTP_USER;
        const pass = process.env.SMTP_PASS;
        const receiver = process.env.RECEIVER_EMAIL || user || "your-email@example.com";

        if (!user || !pass) {
            console.warn("SMTP credentials not configured. Email simulated. Please add SMTP_USER and SMTP_PASS to .env.local");

            // Artificial delay to simulate network latency for the UI
            await new Promise(resolve => setTimeout(resolve, 1500));

            return NextResponse.json({
                success: true,
                warning: "Simulated Email Sent (Config needed in .env)"
            });
        }

        const transporter = nodemailer.createTransport({
            host: host,
            port: port,
            secure: port === 465, // true for 465, false for other ports
            auth: {
                user: user,
                pass: pass,
            },
        });

        const info = await transporter.sendMail({
            from: `"${name}" <${user}>`, // Use authenticated user as sender to avoid DMARC issues
            replyTo: email,              // Set reply-to as the submitter
            to: receiver,
            subject: "⭐ New Emotune Feedback Transmission",
            text: `You have a new message from ${name} (${email}):\n\n${message}`,
            html: `
                <div style="font-family: sans-serif; padding: 20px; background: #0a0a0a; color: #fff;">
                    <h2 style="color: #00f0ff;">New Emotune Feedback 🎵</h2>
                    <p style="color: #aaa;"><strong>From:</strong> ${name}</p>
                    <p style="color: #aaa;"><strong>Email:</strong> ${email}</p>
                    <hr style="border: 1px solid #333;" />
                    <p style="font-size: 16px; white-space: pre-wrap;">${message}</p>
                </div>
            `,
        });

        console.log("Message sent: %s", info.messageId);

        return NextResponse.json({ success: true });
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
        console.error("Error sending email:", error);
        return NextResponse.json({ error: error.message || 'Failed to send email' }, { status: 500 });
    }
}
