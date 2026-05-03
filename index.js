/* 
! 1. Use the inquirer npm package to get user input.
! 2. Use the qr-image npm package to turn the user entered URL into a QR code image.
3. Create a txt file to save the user input using the native fs node module.
*/
import fs from "fs";
import inquirer from "inquirer";
import qr from "qr-image";
inquirer
  .prompt([
    {
      name: "URL",
      message: "Enter the URL for the QR code:",
    },
  ])
  .then(({ URL }) => {
    console.log("DONE >> ", URL);
    const qr_img = qr.image(URL);
    const URLName =
      URL.includes("https://") || URL.includes("www.")
        ? URL.split("https://")[1] || URL.split("www.")[1] 
        : URL;
    const domainName = URLName.split(".com")[0].split(".net")[0].split(".org")[0];
    qr_img.pipe(fs.createWriteStream(`${domainName}.png`));
    fs.writeFile(`${domainName}.txt`, URL, (err) => {
      if (err) {
        throw err;
      }
      console.log(`${URL} saved to ${domainName}.txt`);
    });
  });
