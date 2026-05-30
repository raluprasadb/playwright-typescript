import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {

    dashboardHeader = "//h1";

    async getDashboardTitle() {
        return await this.getText(this.dashboardHeader);
    }
} 