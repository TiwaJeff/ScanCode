import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { IProduit } from "../../model/produit.model";

@Injectable({ providedIn: 'root' })
export class ProduitService {
    private apiUrl = 'http://localhost:3000/produits';

    constructor(private http: HttpClient) { }

    findByCodeBarre(codeBarre: string): Observable<any> {
        return this.http.get(`${this.apiUrl}/code/${codeBarre}`);
    }

    addProduit(data: any): Observable<any> {
        return this.http.post(this.apiUrl, data);
    }

    query(): Observable<IProduit[]> {
        return this.http.get<IProduit[]>(this.apiUrl);
    }

    getAll(): Observable<any[]> {
        return this.http.get<any[]>(this.apiUrl);
    }

    deleteProduit(id: string): Observable<any> {
        return this.http.delete(`${this.apiUrl}/${id}`);
    }

    find(id: string): Observable<any>{
        return this.http.get(`${this.apiUrl}/${id}`);
    }

    updateProduit(id: string, produit: IProduit){
        return this.http.put(`${this.apiUrl}/${id}`, produit);
    }
    
}