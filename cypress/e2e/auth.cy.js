/// <reference types="cypress" />

describe("Auth", function () {
  // Add beforeEach hook to re-create dummy database before each test runs
  beforeEach(function () {
    cy.task("seedDatabase");
  });

  it("should signup", function () {
    cy.visit("/signup");
    cy.get('[data-cy="auth-email"]').click(); // Some cases there may be a bug in Cypress where it won't select input and type inside - can add a click event before to ensure it can select input
    cy.get('[data-cy="auth-email"]').type("test2@example.com");
    cy.get('[data-cy="auth-password"]').type("testPassword");
    cy.get('[data-cy="auth-submit"]').click();

    cy.location("pathname").should("eq", "/takeaways");
    // can use getCookie() method to test cookie creation from app - pass in name of cookie expected to be added
    // Can use its() method to check for a property on an object - this case the value key added to cookie
    cy.getCookie("__session").its("value").should("not.be.empty");
  });

  it("should login", function () {
    // uses the login custom command set in commands.js file
    cy.login();
  });

  it("should logout", function () {
    // uses the login custom command set in commands.js file
    cy.login();

    cy.contains("Logout").click();
    cy.location("pathname").should("eq", "/");
    cy.getCookie("__session").its("value").should("be.empty");
  });
});
