import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";

// src/app/data/services/upload.service.ts
@Injectable({ providedIn: 'root' })
export class UploadService {
  constructor(private http: HttpClient) {}
  upload(file: File) {
    const fd = new FormData();
    fd.append('file', file);
    return this.http.post<{url: string}>(`http://localhost:8081/api/upload`, fd); // proxy ou base complète
  }
}
