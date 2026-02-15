import { defineConfig } from "cypress";

import { seed } from "./prisma/seed-test";

export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:3000",
    setupNodeEvents(on, config) {
      // implement node event listeners here
      on("task", {
        // pass in method that runs outside the browser and on a node.js server
        async seedDatabase() {
          // method will run seed() function from prisma seed-test file which will clear the entire database and create a new one and add dummy data to use in test environment only.
          await seed();
          return null;
        },
      });
    },
  },
});
