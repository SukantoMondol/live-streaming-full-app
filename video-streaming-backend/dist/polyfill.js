"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const crypto = require("crypto");
if (!global.crypto) {
    global.crypto = crypto;
}
if (!global.crypto.randomUUID) {
    global.crypto.randomUUID = crypto.randomUUID;
}
//# sourceMappingURL=polyfill.js.map