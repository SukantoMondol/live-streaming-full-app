"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LiveStream = exports.StreamType = exports.StreamStatus = void 0;
const typeorm_1 = require("typeorm");
const user_entity_1 = require("../users/user.entity");
var StreamStatus;
(function (StreamStatus) {
    StreamStatus["LIVE"] = "LIVE";
    StreamStatus["ENDED"] = "ENDED";
})(StreamStatus || (exports.StreamStatus = StreamStatus = {}));
var StreamType;
(function (StreamType) {
    StreamType["SOLO"] = "SOLO";
    StreamType["PARTY"] = "PARTY";
    StreamType["MULTI"] = "MULTI";
    StreamType["PK"] = "PK";
})(StreamType || (exports.StreamType = StreamType = {}));
let LiveStream = class LiveStream {
};
exports.LiveStream = LiveStream;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], LiveStream.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], LiveStream.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], LiveStream.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], LiveStream.prototype, "hostId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User),
    (0, typeorm_1.JoinColumn)({ name: 'hostId' }),
    __metadata("design:type", user_entity_1.User)
], LiveStream.prototype, "host", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 0 }),
    __metadata("design:type", Number)
], LiveStream.prototype, "viewers", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: StreamStatus,
        default: StreamStatus.LIVE,
    }),
    __metadata("design:type", String)
], LiveStream.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: StreamType,
        default: StreamType.SOLO,
    }),
    __metadata("design:type", String)
], LiveStream.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], LiveStream.prototype, "thumbnail", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], LiveStream.prototype, "startedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Date)
], LiveStream.prototype, "endedAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], LiveStream.prototype, "updatedAt", void 0);
exports.LiveStream = LiveStream = __decorate([
    (0, typeorm_1.Entity)('live_streams')
], LiveStream);
//# sourceMappingURL=live-stream.entity.js.map