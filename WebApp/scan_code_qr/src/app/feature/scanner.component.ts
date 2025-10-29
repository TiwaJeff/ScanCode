import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgxScannerQrcodeComponent } from 'ngx-scanner-qrcode';
import { ProduitService } from '../core/services/produit.service';
import { AuthService } from '../core/services/auth.service';

@Component({
    selector: 'app-scanner',
    standalone: true,
    imports: [CommonModule, NgxScannerQrcodeComponent],
    template: `
    <div class="scanner-container">
      <h2>Scanner un produit</h2>

      <!-- Scanner QR/barcode -->
      <ngx-scanner-qrcode #scanner (scanSuccess)="onScan($event)"></ngx-scanner-qrcode>

      <div class="result">
        <h3>Résultat du scan :</h3>
        <pre>{{ message }}</pre>

        <button (click)="ajouterProduit()" [disabled]="!isAdmin || produitExiste">
          Ajouter produit
        </button>
      </div>
    </div>
  `,
    styles: [
        `
      .scanner-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1rem;
      }
      .result {
        margin-top: 1rem;
        text-align: center;
      }
      pre {
        background: #f4f4f4;
        padding: 0.5rem;
        border-radius: 8px;
      }
    `,
    ],
})
export class ScannerComponent {
    produit: any = null;
    produitExiste = false;
    message = 'Scannez un code-barres...';

    constructor(
        private produitService: ProduitService,
        private authService: AuthService
    ) { }

    get isAdmin(): boolean {
        return this.authService.getRole() === 'ADMIN';
    }

    onScan(event: any) {
        const code = event?.[0]?.value || event?.value || null;

        if (!code) {
            this.message = ' Aucun code détecté';
            return;
        }

        this.message = 'Recherche du produit...';
        this.produitService.findByCodeBarre(code).subscribe({
            next: (res) => {
                this.produit = res;
                this.produitExiste = true;
                this.message = ` Produit trouvé : ${res.nom || 'sans nom'}`;
            },
            error: () => {
                this.produit = null;
                this.produitExiste = false;
                this.message = ' Produit introuvable';
            },
        });
    }

    ajouterProduit() {
        if (!this.isAdmin) {
            this.message = " Vous n'avez pas les droits pour ajouter un produit.";
            return;
        }
        this.message = ' Ouverture du formulaire de création...';
    }
}
