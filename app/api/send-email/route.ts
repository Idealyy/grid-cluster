// app/api/send-email/route.ts
import { NextResponse } from "next/server"
import nodemailer from "nodemailer"
import { z } from "zod"

// Schéma de validation Zod (IMPORTANT pour la sécurité côté serveur)
const contactFormSchema = z.object({
  nom: z.string().min(2).max(50).trim(),
  email: z.string().email().trim(),
  sujet: z.string().min(2).max(100).trim(),
  message: z.string().min(10).max(1000).trim(),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()

    // Validation avec Zod (protection contre les données malveillantes)
    const validatedData = contactFormSchema.parse(body)
    const { nom, email, sujet, message } = validatedData

    // Configuration du transporteur Gmail
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER, // Votre email Gmail
        pass: process.env.GMAIL_APP_PASSWORD, // Mot de passe d'application Gmail
      },
    })

    // Contenu de l'email
    const mailOptions = {
      from: `"${nom}" <${process.env.GMAIL_USER}>`, // Nom du client comme expéditeur
      to: process.env.ENI_EMAIL, // Email de ENI qui reçoit les messages
      replyTo: email, // Pour répondre directement au client
      subject: sujet, // Le sujet directement
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { 
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
                line-height: 1.6; 
                color: #333;
                margin: 0;
                padding: 0;
              }
              .email-body {
                max-width: 100%;
                padding: 20px;
              }
              .message-content {
                white-space: pre-wrap;
                word-wrap: break-word;
                margin-bottom: 30px;
              }
              .signature {
                margin-top: 30px;
                padding-top: 20px;
                border-top: 1px solid #e5e5e5;
                color: #666;
                font-size: 13px;
              }
              .sender-info {
                margin: 5px 0;
              }
            </style>
          </head>
          <body>
            <div class="email-body">
              <div class="message-content">${message.replace(/\n/g, '<br>')}</div>
              
              <div class="signature">
                <div class="sender-info"><strong>${nom}</strong></div>
                <div class="sender-info">${email}</div>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `${message}

---
${nom}
${email}`,
    }

    // Envoi de l'email
    await transporter.sendMail(mailOptions)

    return NextResponse.json(
      { success: true, message: "Email envoyé avec succès" },
      { status: 200 }
    )
  } catch (error) {
    // Gestion des erreurs de validation Zod
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Données invalides", details: error.errors },
        { status: 400 }
      )
    }

    console.error("Erreur lors de l'envoi:", error)
    return NextResponse.json(
      { error: "Erreur lors de l'envoi du message" },
      { status: 500 }
    )
  }
}