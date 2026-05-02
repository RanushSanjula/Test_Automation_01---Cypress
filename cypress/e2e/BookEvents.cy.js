describe('Event Booking Page - Book Events Tests', () => {
  const baseUrl = 'http://localhost:5173';

  beforeEach(() => {
    cy.visit(`${baseUrl}/booking`);
  });



  it('Successful event booking', () => {
    
    cy.get('#event').type('test ($10)');
    cy.get('#userName').type('Ayesh');
    cy.get('#tickets').type('2');
    cy.get('#bookingDate').type('2025-05-01');
    cy.get('button[type="submit"]').click();
    cy.url().should('eq', `${baseUrl}/booking`);

  });

  it('Can not booking with empty fields', () => {
    
    cy.get('#event').type('test ($10');
    cy.get('#userName').should('have.attr', 'required');
    cy.get('#tickets').should('have.attr', 'required');
    cy.get('#bookingDate').should('have.attr', 'required');
    cy.get('button[type="submit"]').click();
    cy.url().should('eq', `${baseUrl}/booking`);
  });




  it('Cannot book event without entering Number of tickets', () => {
    
    cy.get('#event').type('test ($10');
    cy.get('#userName').type('Ayesh');
    cy.get('#tickets').should('have.attr', 'required');
    cy.get('#bookingDate').type('2025-05-01');
    cy.get('button[type="submit"]').click();
    cy.url().should('eq', `${baseUrl}/booking`);
  });

  it('Cannot booking with a past date', () => {
    cy.visit(`${baseUrl}/booking`);
  
    cy.get('#event').type('test ($10');
    cy.get('#userName').type('Ayesh');
    cy.get('#tickets').type('2');
    cy.get('#bookingDate').type('2025-02-01'); 

    cy.url().then((currentUrl) => {
      cy.get('button[type="submit"]').click();
      cy.url().should('eq', currentUrl);
      cy.contains('Booking date cannot be in the past').should('exist');
    });
  });
  





});


