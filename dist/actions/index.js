"use strict";
// OpenProject Actions
// Single raw request action for maximum flexibility
Object.defineProperty(exports, "__esModule", { value: true });
exports.actions = void 0;
// Raw Request Action
const http_1 = require("@prismatic-io/spectral/dist/clients/http");
const rawRequest_1 = require("./rawRequest");
/**
 * Export OpenProject raw request action
 * This single action can handle all OpenProject API endpoints
 */
exports.actions = {
    // Raw HTTP Request
    rawRequest: (0, http_1.buildRawRequestAction)("https://project.team.luminance.com"),
    makeRawRequest: rawRequest_1.makeRawRequest
};
//# sourceMappingURL=index.js.map