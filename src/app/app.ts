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
  
  //função que captura oque foi digitado (valor do input) e mostra no console em real time.
  handleInputKeyup(event: KeyboardEvent){
    const currentText = (event.target as HTMLInputElement).value;
    console.log(currentText)
  }
  handleInputEvent(event: Event){
    const currentText = (event.target as HTMLInputElement).value
    console.log(currentText);

  }
  buttonTitle = 'Título do botão';
  buttonDisable = true;
  
  //função que habilita e desabilita um botão através de outro.
  onButtonClick(){
    this.buttonTitle = 'Título ALTERADOOOOOO';
    this.buttonDisable = this. buttonDisable;
  }


  widthButton1 = '110px';
  widthButton2 = 130;
  stylesObj = {width: '160px', 
    backgroundColor: 'grey'
  }
  updateStyleObj(){
    console.log('updadeStyleOBJ');

    this.stylesObj.width = '170px';
    this.stylesObj.backgroundColor = 'lightblue';
  }
  updateStyleObjCorrect(){
    console.log('updateStyleObjCorrect');

    this.stylesObj = {
      width: '170px',
      backgroundColor: 'lightblue'
    }
  }
  updateWidth(){
    this.widthButton2 = 200;
  }
}
