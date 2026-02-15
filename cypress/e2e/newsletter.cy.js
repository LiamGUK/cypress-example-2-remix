/// <reference types="cypress" />

describe("Newsletter", () => {
  beforeEach(function () {
    cy.task("seedDatabase");
  });

  it("should display a success message", () => {
    // intercept will watch for outgoing HTTP requests and block them for the test - best to add intercept at beginning of test
    // 3rd argument in intercept required in-order to block HTTP request in test - this will be dummy data simulating returned data from HTTP request (POST request on /newsletter will return a status code from server)
    cy.intercept("POST", "/newsletter*", { status: 201 }).as("subscribe"); // will add a spy to HTTP request so you can make assertions that request was made in test
    cy.visit("/");
    cy.get('[data-cy="newsletter-email"]').type("test@example.com");
    cy.get('[data-cy="newsletter-submit"]').click();
    // As using a test database which is cleared for every test from above task() method ensures this test will always pass as test@example.com username will be cleared and re-added again.

    // can wait for intercept stubbed returned value if needed with wait() method
    cy.wait("@subscribe");
    cy.contains("Thanks for signing up");
  });

  it("should display validation errors", function () {
    cy.intercept("POST", "/newsletter*", {
      message: "Email exists already",
    }).as("subscribe");
    cy.visit("/");
    cy.get('[data-cy="newsletter-email"]').type("test@example.com");
    cy.get('[data-cy="newsletter-submit"]').click();
    cy.wait("@subscribe");
    cy.contains("Email exists already");
  });

  it("should successfully create a new contact", function () {
    // Can use Cypress to test backend APIs - request() method allows to make network requests without needing to use frontend of app
    cy.request({
      method: "POST",
      url: "/newsletter",
      body: { email: "test@example.com" },
      form: true, // setting to true would simulate request sending formData otherwise would send data in JSON format
    }).then((res) => {
      expect(res.status).to.equal(201);
    });
  });
});
