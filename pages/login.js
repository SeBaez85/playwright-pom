exports.LoginPage = class LoginPage {
  constructor(page) {
    this.page = page;
    this.username_textbox = page.getByRole("textbox", { name: "Username" });
    this.password_textbox = page.getByRole("textbox", { name: "Password" });
    this.login_button = page.getByRole("button", { name: " Login" });
  }

  async gotoPage() {
    await this.page.goto("https://the-internet.herokuapp.com/login");
  }
  // Se puede agrupar la lógica en una función atómica
  async login(username, password) {
    await this.username_textbox.click();
    await this.username_textbox.fill(username);
    await this.password_textbox.click();
    await this.password_textbox.fill(password);
    await this.login_button.click();
  }

  // Si hay mucha complejidad en las acciones, se pueden crear métodos por separado
  /*enterUsername(){
    await this.username_textbox.click();
    await this.username_textbox.fill(username);
  }

  enterPassword(){}

  clickOnLogin(){}*/
};
