"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MessageController = void 0;
const message_service_js_1 = require("../services/message.service.js");
const response_js_1 = require("../utils/response.js");
class MessageController {
    static async listThreads(req, res, next) {
        try {
            if (!req.user)
                throw new Error('Unauthorized');
            const threads = await message_service_js_1.MessageService.listThreads(req.user);
            return (0, response_js_1.sendSuccess)(res, threads);
        }
        catch (error) {
            return next(error);
        }
    }
    static async getThreadMessages(req, res, next) {
        try {
            const threadId = parseInt(req.params.threadId, 10);
            const messages = await message_service_js_1.MessageService.getThreadMessages(threadId);
            return (0, response_js_1.sendSuccess)(res, messages);
        }
        catch (error) {
            return next(error);
        }
    }
    static async getMessagesByContact(req, res, next) {
        try {
            if (!req.user)
                throw new Error('Unauthorized');
            const contactId = parseInt(req.params.contactId, 10);
            const result = await message_service_js_1.MessageService.getMessagesByContact(contactId, req.user);
            return (0, response_js_1.sendSuccess)(res, result);
        }
        catch (error) {
            return next(error);
        }
    }
    static async sendMessage(req, res, next) {
        try {
            if (!req.user)
                throw new Error('Unauthorized');
            const message = await message_service_js_1.MessageService.sendMessage(req.body, req.user);
            return (0, response_js_1.sendSuccess)(res, message, 'Message dispatched', 201);
        }
        catch (error) {
            return next(error);
        }
    }
    static async markRead(req, res, next) {
        try {
            if (!req.user)
                throw new Error('Unauthorized');
            const threadId = parseInt(req.params.threadId, 10);
            await message_service_js_1.MessageService.markThreadRead(threadId, req.user);
            return (0, response_js_1.sendSuccess)(res, { markedRead: true });
        }
        catch (error) {
            return next(error);
        }
    }
}
exports.MessageController = MessageController;
//# sourceMappingURL=message.controller.js.map