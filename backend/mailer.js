const nodemailer = require('nodemailer');
const path = require('path');

async function sendRegistrationConfirmation(student, event) {

    let testAccount = await nodemailer.createTestAccount();

   
    let transporter = nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        secure: false,
        auth: {
            user: testAccount.user, 
            pass: testAccount.pass, 
        },
    });


    const mailOptions = {
        from: '"UniVerse Event Hub" <noreply@universe.com>',
        to: student.email, 
        subject: `Confirmation for Event: ${event.title}`,
        html: `
            <h1>Congratulations, ${student.name}!</h1>
            <p>You have successfully registered for the following event:</p>
            <h2>${event.title}</h2>
            <p><b>Date:</b> ${new Date(event.date).toLocaleDateString()}</p>
            <p><b>Time:</b> ${event.time}</p>
            <p><b>Venue:</b> ${event.venue}</p>
            <h3>Description:</h3>
            <p>${event.description}</p>
            <p>Here is the event poster:</p>
            <img src="cid:eventposter" style="max-width: 100%; height: auto;"/>
        `,
        attachments: [{
            filename: 'poster.jpg', 
            path: path.join(__dirname, event.image_path), 
            cid: 'eventposter' 
        }]
    };


    let info = await transporter.sendMail(mailOptions);

    console.log('Message sent: %s', info.messageId);

    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
}

module.exports = { sendRegistrationConfirmation };