describe('Event Submission Page - Add Events Tests', () => {
  const baseUrl = 'http://localhost:5173';

  beforeEach(() => {
    cy.visit(`${baseUrl}/events`);
  });

  
  it('Successful event details submission', () => {
    
    cy.get('#eventName').type('Mega j');
    cy.get('#eventDescription').type('This is msuical show');
    cy.get('#eventDate').type('2025-05-02');
    cy.get('#eventTime').type('18:00');
    cy.get('#location').type('SLIIT');
    cy.get('#ticketPrice').type('500');
    cy.get('button[type="submit"]').click();
    cy.url().should('eq', `${baseUrl}/events`);
  });

  it('Cannot submit details without entering event name', () => {
    
    cy.get('#eventName').should('have.attr', 'required');
    cy.get('#eventDescription').type('This is musical show');
    cy.get('#eventDate').type('2025-05-02');
    cy.get('#eventTime').type('18:00');
    cy.get('#location').type('SLIIT');
    cy.get('#ticketPrice').type('500');
    cy.get('button[type="submit"]').click();
    cy.url().should('eq', `${baseUrl}/events`);
  });

  it('Cannot submit details without entering date', () => {
    
    cy.get('#eventName').type('Mega j');
    cy.get('#eventDescription').type('This is musical show');
    cy.get('#eventDate').should('have.attr', 'required');
    cy.get('#eventTime').type('18:00');
    cy.get('#location').type('SLIIT');
    cy.get('#ticketPrice').type('500');
    cy.get('button[type="submit"]').click();
    cy.url().should('eq', `${baseUrl}/events`);
  });

  it('Cannot submit details without entering time', () => {
    
    cy.get('#eventName').type('Mega j');
    cy.get('#eventDescription').type('This is musical show');
    cy.get('#eventDate').type('2025-05-02');
    cy.get('#eventTime').should('have.attr', 'required');
    cy.get('#location').type('SLIIT');
    cy.get('#ticketPrice').type('500');
    cy.get('button[type="submit"]').click();
    cy.url().should('eq', `${baseUrl}/events`);
  });

  it('Cannot select past dates', () => {
    
    cy.get('#eventName').type('Mega j');
    cy.get('#eventDescription').type('This is musical show');
    cy.get('#eventDate').type('2025-04-02');
    cy.get('#eventTime').type('18:00');
    cy.get('#location').type('SLIIT');
    cy.get('#ticketPrice').type('500');
    cy.get('button[type="submit"]').click();
    cy.url().should('eq', `${baseUrl}/events`);
  });




});
