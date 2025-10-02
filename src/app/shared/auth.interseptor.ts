import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { catchError, Observable, throwError } from "rxjs";
import { Router } from "@angular/router";

import { AuthService } from "../admin/auth-service";
import { environment } from "../../environments/environments";

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
    constructor(
        private auth: AuthService,
        private router: Router,
    ) {}

    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        const token = this.auth.token;
        if (token && req.url.includes(environment.fbdbUrl)) {
            req = req.clone({
                setParams: { auth: token }
            })
        }

        return next.handle(req)
        .pipe(
            catchError(error => {
                if (error.status === 401) {
                    this.auth.logout()
                    this.router.navigate(["/admin", "login"])
                }
                return throwError(() => error)
            })
        )
    }
}