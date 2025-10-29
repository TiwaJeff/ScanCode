import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProduitService } from '../../../core/services/produit.service';
import { IProduit } from '../../../model/produit.model';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-produits-edit',
  imports: [ReactiveFormsModule, CommonModule],
  standalone: true,
  templateUrl: './produits-edit.html',
  styleUrl: './produits-edit.css'
})
export class ProduitsEdit implements OnInit {
  id: string = '';
  prodForm: FormGroup;
  successMessage = '';

  constructor(
    private router: Router,
    private produitService: ProduitService,
    private route: ActivatedRoute,
    private fb: FormBuilder) {
    this.prodForm = this.fb.group({
      nom: ['', Validators.required],
      prix: ['', Validators.required],
      description: [''],
      codeBarre: ['']
    })
  }

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id') ?? '';
    if (this.id) {
      this.produitService.find(this.id).subscribe({
        next: (data: IProduit) => {
          console.log('🟢 Produit reçu du backend:', data); // ← ajoute ceci
          this.prodForm.patchValue({
            codeBarre: data.codeBarre?? 'non defini',
            nom: data.nom?? '',
            prix: data.prix?? '',
            description: data.description?? ''
          });
        },
      });
    }
  }

  onSubmit(): void {
    if (this.prodForm.valid && this.id) {
      this.produitService.updateProduit(this.id, this.prodForm.value).subscribe({
        next: () => {
          this.prodForm.reset();
          //  Ajout du SweetAlert2 ici
          Swal.fire({
            title: 'Succès',
            text: 'Produit modifier avec succès !',
            icon: 'success',
            timer: 2000,
            showConfirmButton: false
          });
          setTimeout(() => {
            this.router.navigate(['/produits']);
          }, 2500);
        },
        error: (err) => {
          console.error(err);

          //  SweetAlert2 pour erreur
          Swal.fire({
            title: 'Erreur',
            text: 'Impossible modifier le produit.',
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
