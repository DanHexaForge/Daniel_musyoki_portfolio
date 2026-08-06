import { Resend } from "resend";

const resend = new Resend(
  process.env.RESEND_API_KEY
);


export async function POST(request) {

  try {

    const body = await request.json();

    const {
      name,
      email,
      message,
    } = body;


    await resend.emails.send({

      from:
        "Portfolio Contact <onboarding@resend.dev>",

      to:
        process.env.CONTACT_EMAIL,

      subject:
        `Portfolio message from ${name}`,

      replyTo:
        email,

      html:
      `
      <h2>New Portfolio Message</h2>

      <p>
      <strong>Name:</strong>
      ${name}
      </p>

      <p>
      <strong>Email:</strong>
      ${email}
      </p>

      <p>
      <strong>Message:</strong>
      </p>

      <p>
      ${message}
      </p>
      `

    });


    return Response.json({
      success:true,
    });


  } catch(error){

    console.error(error);

    return Response.json(
      {
        success:false,
      },
      {
        status:500,
      }
    );

  }

}