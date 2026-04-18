import { SelectablePage } from "../pageObjects/SelectablePage";

describe("MD_1_E_Kazmers", () => {
  context("Selectable scenarios", () => {
    beforeEach(() => {
      //cy.visit('https://demoqa.com/selectable');
      SelectablePage.visit();
    });
    it("Select grid", () => {
      //select grid
      //cy.get("#demo-tab-grid").click();
      SelectablePage.gridField.click();
      //click numbers
      SelectablePage.itemTwo.click();
      SelectablePage.itemFour.click();
      SelectablePage.itemSix.click();
      SelectablePage.itemEight.click();
      //validate highlighted
      SelectablePage.itemTwo.should("have.class", "active");
      SelectablePage.itemFour.should("have.class", "active");
      SelectablePage.itemSix.should("have.class", "active");
      SelectablePage.itemEight.should("have.class", "active");
      //validate not hihglighted
      SelectablePage.itemOne.should("not.have.class", "active");
      SelectablePage.itemThree.should("not.have.class", "active");
      SelectablePage.itemFive.should("not.have.class", "active");
      SelectablePage.itemSeven.should("not.have.class", "active");
      SelectablePage.itemNine.should("not.have.class", "active");
    });
  });
});
