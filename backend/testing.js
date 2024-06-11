const crypto = require('crypto');

const ENCRYPTION_KEY_HEX = '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08';
const ENCRYPTION_KEY = Buffer.from(ENCRYPTION_KEY_HEX, 'hex');

function encrypt(data, key) {
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);
    let encrypted = cipher.update(data, 'utf8', 'binary');
    encrypted += cipher.final('binary');
    // Note: Direct conversion of binary data to base64 might differ in encoding specifics
    const combined = `${Buffer.from(encrypted, 'binary').toString('base64')}::${iv.toString('base64')}`;
    return Buffer.from(combined).toString('base64');
}


function decrypt(data, key) {
    // Base64 decode the data to get the combined encrypted data and IV
    const combined = Buffer.from(data, 'base64').toString('binary');
    const parts = combined.split('::');
    if (parts.length !== 2) {
        throw new Error('The encrypted data is incorrectly formatted.');
    }

    // Extract encrypted data and IV, then base64-decode each separately for decryption
    const encryptedText = Buffer.from(parts[0], 'binary');
    const iv = Buffer.from(parts[1], 'binary');

    const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv);
    let decrypted = decipher.update(encryptedText, 'binary', 'utf8');
    decrypted += decipher.final('utf8');
    return decrypted;
}

// Example usage
const originalCNIC = '42101-9747588-7'; // Dummy CNIC for demonstration
const encryptedCNIC = encrypt(originalCNIC, ENCRYPTION_KEY);
console.log('Encrypted CNIC:', encryptedCNIC);
//const decryptedCNIC = decrypt(encryptedCNIC, ENCRYPTION_KEY);

const decryptedCNIC = decrypt("WENpZmYwTFZrTG5sWmNrUWFpOFRqUT09OjphtfGoePPE/r51HZlquxUt", ENCRYPTION_KEY);
console.log('Decrypted CNIC:', decryptedCNIC);
console.log('Decrypted CNIC:', "WENpZmYwTFZrTG5sWmNrUWFpOFRqUT09OjphtfGoePPE/r51HZlquxUt");

