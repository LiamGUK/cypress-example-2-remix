/// <reference types="cypress" />

describe("Takeaways", () => {
  beforeEach(function () {
    // pass in name of event method created in cypress.config file to creating a dummy database just for test environment - function will delete database and add dummy data for every individual test inside test suite
    // Should NEVER use tests for production database's - should create a dummy version of database to use only in test environment (don't want to delete or edit production data)
    cy.task("seedDatabase");
  });

  it("should display a list of fetched takeaways", () => {
    cy.visit("/");
    // Should have at least 2 <li> elements when the page loads
    cy.get('[data-cy="takeaway-item"]').should("have.length", 2);
  });

  it("should add a new takeaway", function () {
    // use intercept() to make sure no network requests are used on production database & only uses dummy data in tests
    cy.intercept("POST", "/takeaways/new*", "success").as("createTakeaway");
    cy.login();
    cy.visit("/takeaways/new");
    cy.get('[data-cy="title"]').click();
    cy.get('[data-cy="title"]').type("TestTitle1");
    cy.get('[data-cy="body"]').type("TestBody1");
    cy.get('[data-cy="create-takeaway"]').click();
    cy.wait("@createTakeaway")
      .its("request.body")
      .should("match", /TestTitle1.*TestBody1/);
  });
});
