import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Comment, CreateCommentRequest } from '../models/comment.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CommentsService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/comments`;

  // GET /api/comments?taskId=1
  getComments(taskId: number): Observable<Comment[]> {
    const params = new HttpParams().set('taskId', taskId.toString());
    return this.http.get<Comment[]>(this.apiUrl, { params });
  }

  // POST /api/comments
  createComment(commentData: CreateCommentRequest): Observable<Comment> {
    return this.http.post<Comment>(this.apiUrl, commentData);
  }
}
