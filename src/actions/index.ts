// OpenProject Actions
// Exports all implemented OpenProject actions

// Work Package Actions
import {
  listWorkPackages,
  getWorkPackage,
  createWorkPackage,
  updateWorkPackage,
  deleteWorkPackage,
} from "./workPackages";

// Project Actions
import {
  listProjects,
  getProject,
  createProject,
  updateProject,
} from "./projects";

// User Actions
import {
  listUsers,
  getUser,
  getCurrentUser,
  createUser,
  updateUser,
} from "./users";
// import { listTimeEntries, getTimeEntry, createTimeEntry, updateTimeEntry } from "./timeEntries";
// import { listActivities, getActivity } from "./activities";

/**
 * Export all OpenProject actions
 */
export const actions = {
  // Work Package Actions
  listWorkPackages,
  getWorkPackage,
  createWorkPackage,
  updateWorkPackage,
  deleteWorkPackage,

  // Project Actions
  listProjects,
  getProject,
  createProject,
  updateProject,

  // User Actions
  listUsers,
  getUser,
  getCurrentUser,
  createUser,
  updateUser,

  // Time Entry Actions
  // listTimeEntries,
  // getTimeEntry,
  // createTimeEntry,
  // updateTimeEntry,

  // Activity Actions
  // listActivities,
  // getActivity,
};
