import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { ProduitService } from '../../../core/services/produit.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-produits-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './produits-add.html',
  styleUrl: './produits-add.css'
})
export class ProduitsAdd {
  prodForm: FormGroup;
  successMessage = '';

  constructor(private fb: FormBuilder, private produitService: ProduitService, private router: Router) {
    this.prodForm = this.fb.group({
      codeBarre: ['', Validators.required],
      nom: ['', Validators.required],
      prix: ['', Validators.required],
      description: [''],
    });
  }

  onSubmit() {
    console.log(this.prodForm.value);

    if (this.prodForm.valid) {
      console.log(this.prodForm.value);
      this.produitService.addProduit(this.prodForm.value).subscribe({
        next: (res) => {
          console.log('Produit ajouté avec succès', res);
          this.prodForm.reset();

          //  Ajout du SweetAlert2 ici
          Swal.fire({
            title: 'Succès',
            text: 'Produit ajouté avec succès !',
            icon: 'success',
            timer: 2000,
            showConfirmButton: false
          });

          setTimeout(() => {
            this.router.navigate(['/produits']);
          }, 3000);
        },
        error: (err) => {
          console.error(err);

          //  SweetAlert2 pour erreur
          Swal.fire({
            title: 'Erreur',
            text: 'Impossible d’ajouter le produit.',
            icon: 'error'
          });
        }
      });

    } else {
      this.prodForm.markAllAsTouched();
    }
  }

  isInvalid(controlName: string): boolean {
    const control = this.prodForm.get(controlName);
    return control ? control.invalid && control.touched : false;
  }
}
