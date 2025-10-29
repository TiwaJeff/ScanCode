export interface IProduit {
    id: string;
    nom?: string;
    description?: string;
    prix?: number;
    codeBarre: string;
    qrCodePath: string;
}