import * as crypto from 'crypto';

if (!global.crypto) {
    // @ts-ignore
    global.crypto = crypto;
}

if (!global.crypto.randomUUID) {
    // @ts-ignore
    global.crypto.randomUUID = crypto.randomUUID;
}
