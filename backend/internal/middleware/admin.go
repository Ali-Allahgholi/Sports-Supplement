package middleware

import "net/http"

func AdminOnly(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		claims, ok := GetClaims(r.Context())
		if !ok {
			WriteError(w, http.StatusUnauthorized, "احراز هویت انجام نشده است.")
			return
		}
		if claims.Role != "admin" {
			WriteError(w, http.StatusForbidden, "شما دسترسی مدیریت ندارید.")
			return
		}
		next.ServeHTTP(w, r)
	})
}
