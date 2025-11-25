import { BasePage } from "../base/BasePage";

export class DashboardPage extends BasePage {

  private userMenu = ".oxd-userdropdown-tab";     // example selector
  private logoutBtn = "text=Logout";

  async logout() {
    await this.click(this.userMenu);
    await this.click(this.logoutBtn);
  }
}
