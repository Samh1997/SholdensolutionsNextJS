import sgMail from '@sendgrid/mail';

export const sendEmail = async (fullName: any, company: any, email: any, message: any, subject: any) => {
    if (!process.env.SENDGRID_API_KEY) {
        throw new Error('SENDGRID_API_KEY is not defined in the environment variables.');
      }
      
      const apiKey = process.env.SENDGRID_API_KEY;
      
    sgMail.setApiKey(process.env.SENDGRID_API_KEY);


    const msg = {
        to: 'info@sholdensolutions.com', // Change to your recipient
        from: 'S.Holden@sholdensolutions.com', // Change to your verified sender
        subject: subject,
        text: 'and easy to do anywhere, even with Node.js',
        html: 'From: '+ fullName + '<br><br>Company: ' + company + ' - ' + email + '<br><br>Message:<br>' + message,
    };

  try {
    await sgMail.send(msg);
    console.log(`Email sent to ${email}`);
  } catch (error) {
    console.error(error);
  }
};