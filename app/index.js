const puppeteer = require('puppeteer');
const fs = require('fs');
const nodemailer = require('nodemailer');

(async () => {
    await loadUrl('https://google.com');
})();


async function loadUrl(url) {
    return new Promise(function (resolve, reject) {
        (async () => {
            console.log('Loading: ' + url);
            // const browser = await puppeteer.launch();
            const browser = await puppeteer.launch({ headless: true, args: ['--single-process', '--no-zygote', '--no-sandbox'] })
            // const browser = await puppeteer.launch({headless: true, args: ["--no-sandbox", "--disabled-setupid-sandbox"]});
            const page = await browser.newPage();
            // await page.goto(url, { waitUntil: 'load', timeout: 0 });
            // await page.goto(url, { waitUntil: 'networkidle2', timeout: 0 }).catch(e => void 0);
            await page.goto(url, { waitUntil: 'load', timeout: 0 }).catch(e => void 0);
            await page.screenshot({ path: 'screenshot.png' });
            await browser.close();
            await sendmail(url);
            console.log('Done: ' + url);
            resolve('resolved');
        })();
    }).catch(Promise.TimeoutError, function (error) {
        console.log('Task timed out', error);
        resolve('resolved');
    }).catch(function (e) {
        console.log('Error: ' + e);
        // reject('resolved');
    });
}

async function sendmail(emailSubject) {

    return new Promise((resolve, reject) => {

        let filename = `screenshot.png`;

        nodemailer.createTestAccount((err, account) => {
            let transporter = nodemailer.createTransport({
                host: 'email-smtp.us-east-1.amazonaws.com', // smtp host
                // port: 25,
                // secure: false,
                port: 465,
                secure: true,
                tls: {
                    maxVersion: 'TLSv1.3',
                    minVersion: 'TLSv1.2',
                    ciphers: 'TLS_AES_128_GCM_SHA256',
                },
                auth: {
                    user: '', //smtp user
                    pass: '' //smtp password
                }
            });

            let mailOptions = {
                from: 'noreply@img-corp.net',
                to: 'email@img-corp.net',
                cc: '',
                subject: 'IMG Daily Task: ' + emailSubject + ' 🎉',
                text: 'Automate email for IMG Cron report ' + emailSubject + ' direct to you from IMG Bot  🎉',
                html: '<b>Automate email for IMG Cron report ' + emailSubject + ' direct to you from IMG Bot  🎉</b>',
                attachments: [
                    {
                        filename: filename,
                        path: filename,
                    }
                ]
            };

            transporter.sendMail(mailOptions, function (error, info) {
                if (error) {
                    console.log("sendMail error is: " + error);
                    resolve(false); // or use rejcet(false) but then you will have to handle errors
                }
                else {
                    console.log('Email sent: ' + info.response);
                    resolve(true);
                }
            });

        });

    });

}
