import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-registro',
  styleUrl: './registro.scss',
  templateUrl: './registro.html',
})

export class Registro {

  enviado = false;

  formulario = new FormGroup({
    nombre: new FormControl('', [
      Validators.required,
      Validators.minLength(3)
    ]),
    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),
    telefono: new FormControl('', [
      Validators.required,
      Validators.pattern(/^[0-9]{9}$/)
    ]),
    ciudad: new FormControl('', [
      Validators.required
    ]),

    marca: new FormControl('', [
      Validators.required
    ]),
    modelo: new FormControl('', [
      Validators.required
    ]),
    ano: new FormControl('', [
      Validators.required,
      Validators.pattern(/^(18|19|20)\d{2}$/),
      Validators.min(1900),
      Validators.max(new Date().getFullYear())
    ]),
    matricula: new FormControl('', [
      Validators.required
    ]),
    categoria: new FormControl('', [
      Validators.required
    ])
  });

  enviarFormulario(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      this.enviado = false;
      return;
    }

    this.enviado = true;
    console.log('Inscripción:', this.formulario.value);

    this.formulario.reset();
  }

}
