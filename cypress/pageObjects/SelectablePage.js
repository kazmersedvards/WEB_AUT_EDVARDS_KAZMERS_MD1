import { basePage } from "./basePage";
export class SelectablePage extends basePage {
  static get url() {
    return "/selectable";
  }

  static get gridField() {
    return cy.get("#demo-tab-grid");
  }
  static get itemOne() {
    return cy.get("#gridContainer").contains("One");
  }
  static get itemTwo() {
    return cy.get("#gridContainer").contains("Two");
  }
  static get itemThree() {
    return cy.get("#gridContainer").contains("Three");
  }
  static get itemFour() {
    return cy.get("#gridContainer").contains("Four");
  }
  static get itemFive() {
    return cy.get("#gridContainer").contains("Five");
  }
  static get itemSix() {
    return cy.get("#gridContainer").contains("Six");
  }
  static get itemSeven() {
    return cy.get("#gridContainer").contains("Seven");
  }
  static get itemEight() {
    return cy.get("#gridContainer").contains("Eight");
  }
  static get itemNine() {
    return cy.get("#gridContainer").contains("Nine");
  }
}
