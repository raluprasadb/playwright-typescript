import { BasePage } from './BasePage';

export class LoginPage extends BasePage {

    username = "#username";
    password = "#password";
    loginBtn = "#loginBtn";

    async login(user: string, pass: string) {

        await this.fill(this.username, user);
        await this.fill(this.password, pass);
        await this.click(this.loginBtn);
    }
}