// OpenProject Prismatic Component
// Main component export file

import { component } from "@prismatic-io/spectral";

import { connections } from "./connections";

import { actions } from "./actions";

// TODO: Import data sources when implemented
// import { dataSources } from "./data-sources";

export default component({
  key: "openproject",
  display: {
    label: "OpenProject - INTERNAL",
    description:
      "Integrate with OpenProject API v3 to manage projects, work packages, users, and time tracking",
    iconPath: "icon.png",
    category: "Application Connectors",
  },
  documentationUrl: "https://prismatic.io/docs/components/openproject/",
  public: false,
  connections,
  actions,
  // dataSources, // TODO: Uncomment when data sources are implemented
});
