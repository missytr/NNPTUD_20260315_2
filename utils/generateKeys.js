const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

function generateKeys() {
    const { privateKey, publicKey } = crypto.generateKeyPairSync('rsa', {
        modulusLength: 2048,
        publicKeyEncoding: {
            type: 'spki',
            format: 'pem'
        },
        privateKeyEncoding: {
            type: 'pkcs8',
            format: 'pem'
        }
    });

    const dir = path.join(__dirname, '..', 'keys');
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir);
    }

    fs.writeFileSync(path.join(dir, 'private_key.pem'), privateKey);
    fs.writeFileSync(path.join(dir, 'public_key.pem'), publicKey);

    console.log('Keys generated successfully in /keys folder');
}

generateKeys();
