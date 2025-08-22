"use strict";
// OpenProject Actions
// Exports all implemented OpenProject actions
Object.defineProperty(exports, "__esModule", { value: true });
exports.actions = void 0;
// Work Package Actions
const workPackages_1 = require("./workPackages");
// Project Actions
const projects_1 = require("./projects");
// User Actions
const users_1 = require("./users");
// import { listTimeEntries, getTimeEntry, createTimeEntry, updateTimeEntry } from "./timeEntries";
// import { listActivities, getActivity } from "./activities";
/**
 * Export all OpenProject actions
 */
exports.actions = {
    // Work Package Actions
    listWorkPackages: workPackages_1.listWorkPackages,
    getWorkPackage: workPackages_1.getWorkPackage,
    createWorkPackage: workPackages_1.createWorkPackage,
    updateWorkPackage: workPackages_1.updateWorkPackage,
    deleteWorkPackage: workPackages_1.deleteWorkPackage,
    // Project Actions
    listProjects: projects_1.listProjects,
    getProject: projects_1.getProject,
    createProject: projects_1.createProject,
    updateProject: projects_1.updateProject,
    // User Actions
    listUsers: users_1.listUsers,
    getUser: users_1.getUser,
    getCurrentUser: users_1.getCurrentUser,
    createUser: users_1.createUser,
    updateUser: users_1.updateUser,
    // Time Entry Actions
    // listTimeEntries,
    // getTimeEntry,
    // createTimeEntry,
    // updateTimeEntry,
    // Activity Actions
    // listActivities,
    // getActivity,
};
//# sourceMappingURL=index.js.map