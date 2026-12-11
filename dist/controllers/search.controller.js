"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchController = void 0;
const search_service_js_1 = require("../services/search.service.js");
const response_js_1 = require("../utils/response.js");
class SearchController {
    static async search(req, res, next) {
        try {
            const q = String(req.query.q || '');
            const results = await search_service_js_1.SearchService.searchAll(q);
            return (0, response_js_1.sendSuccess)(res, results);
        }
        catch (error) {
            return next(error);
        }
    }
}
exports.SearchController = SearchController;
//# sourceMappingURL=search.controller.js.map