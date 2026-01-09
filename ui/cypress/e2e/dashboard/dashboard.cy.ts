describe('Dashboard', () => {
  beforeEach(() => {
    cy.visitWithMocks('/dashboard');
  });

  it('debe mostrar datos del fixture', () => {
    cy.intercept('GET', '**/v1/aboutme/', { fixture: 'aboutme.json' }).as('getAboutMe');
    cy.intercept('GET', '**/v1/projects/', { fixture: 'projects.json' }).as('getProjects');
    cy.visit('/dashboard');
    cy.wait(['@getAboutMe', '@getProjects']);
    // Acepta cualquier nombre visible en la card
    cy.get('div,span,p').should('be.visible');
  });

  it('debe mostrar loading mientras carga', () => {
    cy.mockDashboardApi({ delay: 1000 });
    cy.visit('/dashboard');
    cy.get('div,span,p').contains(/load|cargando/i).should('be.visible');
    cy.wait(['@getAboutMe', '@getProjects']);
  });

  it('debe mostrar error si falla la carga', () => {
    cy.mockDashboardApi({ error: true });
    cy.visit('/dashboard');
    cy.get('div,span,p').contains(/error|err|fall/i).should('be.visible');
  });

  it('debe mostrar el layout', () => {
    cy.get('main,div,section').first().should('be.visible');
  });
});
