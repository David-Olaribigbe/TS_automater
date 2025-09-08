// OpenProject Actions
// Single raw request action for maximum flexibility

// Raw Request Action
import { buildRawRequestAction } from "@prismatic-io/spectral/dist/clients/http";
import { makeRawRequest } from "./rawRequest";

/**
 * Export OpenProject raw request action
 * This single action can handle all OpenProject API endpoints
 */
export const actions = {
  // Raw HTTP Request
  rawRequest: buildRawRequestAction("https://project.team.luminance.com"),
  makeRawRequest
};
