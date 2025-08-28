import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('projeto2');
  inputText = "Texto Inicial";
  inputType = "text";
  //Propriedade do elemento que habilita ou desabilita a interação do usuário com o elemento
  isDisabled = false;

  enableInput(){
    this.isDisabled = false;
  }

  desableInput(){
    this.isDisabled = true;
  }
  setPasswordTypeInput(){
    this.inputType = 'password';
  }
  setTextTypeInput(){
    this.inputType = 'text';
  }
}
