import { Component, OnInit, signal } from '@angular/core';
import { IProduit } from '../../../model/produit.model';
import { ProduitService } from '../../../core/services/produit.service';
import { ZXingScannerModule } from '@zxing/ngx-scanner';
import { CommonModule } from '@angular/common';
import { BarcodeFormat } from '@zxing/library';

@Component({
  selector: 'app-scanner',
  imports: [CommonModule, ZXingScannerModule],
  standalone: true,
  templateUrl: './scanner.html',
  styleUrls: ['./scanner.css']
})
export class Scanner {
   formats: BarcodeFormat[] = [
    BarcodeFormat.CODE_128,
    BarcodeFormat.EAN_13,
    BarcodeFormat.QR_CODE
  ];
   scannedCode = signal<string>('');
  produit = signal<IProduit | null>(null);

  availableDevices: MediaDeviceInfo[] = [];
  currentDevice: MediaDeviceInfo | undefined;

  hasDevices = signal(false);
  showProductDetails = signal(false);

  constructor(private produitService: ProduitService) {}

  // caméra détectée
  onCamerasFound(devices: MediaDeviceInfo[]): void {
    this.availableDevices = devices;
    this.hasDevices.set(devices.length > 0);
    this.currentDevice = devices[0];
  }

  // code scanné
  onCodeResult(code: string) {
    this.scannedCode.set(code);
    this.produitService.findByCodeBarre(code).subscribe({
      next: (res: IProduit) => {
        this.produit.set(res);
        this.showProductDetails.set(true);
      },
      error: () => {
        this.produit.set(null);
        this.showProductDetails.set(false);
      }
    });
  }

  // changer caméra
  changeCamera(event: Event) {
    const select = event.target as HTMLSelectElement;
    const deviceId = select.value;
    const device = this.availableDevices.find(d => d.deviceId === deviceId);
    if (device) this.currentDevice = device;
  }
}
