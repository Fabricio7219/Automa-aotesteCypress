describe('Date Picker - DemoQA', () => {
  it('deve alterar data para uma data futura', () => {
    cy.visit('https://demoqa.com/date-picker');

    cy.get('#datePickerMonthYearInput').clear().type('12/25/2027{enter}');
    cy.get('#datePickerMonthYearInput').should('have.value', '12/25/2027');
  });

  it('deve alterar data para uma data passada', () => {
    cy.visit('https://demoqa.com/date-picker');

    cy.get('#datePickerMonthYearInput').clear().type('01/10/2021{enter}');
    cy.get('#datePickerMonthYearInput').should('have.value', '01/10/2021');
  });
});
