"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const message_controller_js_1 = require("../controllers/message.controller.js");
const auth_middleware_js_1 = require("../middlewares/auth.middleware.js");
const validate_middleware_js_1 = require("../middlewares/validate.middleware.js");
const portal_validator_js_1 = require("../validators/portal.validator.js");
const router = (0, express_1.Router)();
router.use(auth_middleware_js_1.authenticateToken);
router.get('/threads', message_controller_js_1.MessageController.listThreads);
router.get('/threads/:threadId', message_controller_js_1.MessageController.getThreadMessages);
router.get('/contact/:contactId', message_controller_js_1.MessageController.getMessagesByContact);
router.post('/', (0, validate_middleware_js_1.validateBody)(portal_validator_js_1.sendMessageSchema), message_controller_js_1.MessageController.sendMessage);
router.patch('/threads/:threadId/read', message_controller_js_1.MessageController.markRead);
exports.default = router;
//# sourceMappingURL=message.routes.js.map