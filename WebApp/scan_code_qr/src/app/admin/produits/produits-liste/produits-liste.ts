import { Component, inject, OnInit, signal, HostListener } from '@angular/core';
import { ProduitService } from '../../../core/services/produit.service';
import { IProduit } from '../../../model/produit.model';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import Swal from 'sweetalert2';
import { ZXingScannerModule } from '@zxing/ngx-scanner';
import { BarcodeFormat } from '@zxing/library';

@Component({
  selector: 'app-produits-liste',
  standalone: true,
  imports: [RouterLink, CommonModule, ZXingScannerModule],
  templateUrl: './produits-liste.html',
  styleUrls: ['./produits-liste.css']
})
export class ProduitsListe implements OnInit {

  private produitService = inject(ProduitService);
  produits = signal<IProduit[]>([]); // signal contenant tous les produits
  openIndex: number | null = null;
  scannedCode: string = '';
  currentDevice?: MediaDeviceInfo;
  formats = [BarcodeFormat.CODE_128, BarcodeFormat.QR_CODE];
  backendUrl = 'http://localhost:3000'; // URL pour accéder aux QR codes

  ngOnInit(): void {
    this.query();
  }

  /** Charger les produits */
  query(): void {
    this.produitService.query().subscribe({
      next: (res: IProduit[]) => {
        
        this.produits.set(res); // mise à jour du signal
      },
      error: (err) => {
        console.error('Erreur:', err);
      }
    });
  }

  /** Méthode pour obtenir l’URL complète du QR code */
 getQrCodeUrl(filePath: string): string {
  if (!filePath) return ''; // pas de QR code
  const fileName = filePath.split('\\').pop(); // récupère "chou.png" depuis le chemin complet
  return `http://localhost:3000/qrcodes/${fileName}`;
}

  /** Gestion de la caméra pour le scanner */
  onCamerasFound(devices: MediaDeviceInfo[]): void {
    if (devices && devices.length > 0) {
      this.currentDevice = devices[0]; // utiliser la première caméra
    }
  }

  /** Récupération du code scanné */
  onCodeResult(result: string): void {
    console.log('Code scanné:', result);
    this.scannedCode = result;
    // ici tu peux filtrer la liste des produits ou naviguer vers un produit spécifique
  }

  /** Toggle dropdown pour les actions */
  toggleDropdown(index: number) {
    this.openIndex = this.openIndex === index ? null : index;
  }

  /** Supprimer un produit */
  deleteProduit(id: string): void {
    Swal.fire({
      title: 'Confirmation',
      text: 'Voulez-vous vraiment supprimer ce produit ?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler'
    }).then(result => {
      if (result.isConfirmed) {
        this.produitService.deleteProduit(id).subscribe({
          next: () => {
            Swal.fire({
              title: 'Supprimé',
              text: 'Le produit a été supprimé avec succès.',
              icon: 'success',
              timer: 1500,
              showConfirmButton: false
            });
            this.query(); // recharge la liste
          },
          error: (err) => {
            Swal.fire('Erreur', 'Impossible de supprimer ce produit.', 'error');
            console.error(err);
          }
        });
      }
    });
  }

  /** Mettre à jour un produit */
  updateProduit(id: string | undefined) {
    console.log('Updating product with ID:', id);
    // navigation vers le formulaire de modification si besoin
  }

  /** Fermer les dropdown si clic à l’extérieur */
  @HostListener('document:click', ['$event'])
  onClickOutside(event: Event) {
    const target = event.target as HTMLElement;
    if (!target.closest('.dropdown')) {
      this.openIndex = null;
    }
  }
}
