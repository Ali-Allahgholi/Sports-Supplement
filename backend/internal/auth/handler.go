package auth

import (
	"encoding/json"
	"errors"
	"net/http"
	"time"

	"sports-supplement-backend/internal/middleware"
)

type Handler struct {
	service     *Service
	expireHours int
}

func NewHandler(service *Service, expireHours int) *Handler {
	return &Handler{
		service:     service,
		expireHours: expireHours,
	}
}

func (h *Handler) Register(w http.ResponseWriter, r *http.Request) {
	var req struct {
		Name     string `json:"name"`
		Phone    string `json:"phone"`
		Email    string `json:"email"`
		Password string `json:"password"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		middleware.WriteError(w, http.StatusBadRequest, "بدنه درخواست نامعتبر است.")
		return
	}

	resp, err := h.service.Register(r.Context(), req.Name, req.Phone, req.Email, req.Password)
	if err != nil {
		middleware.WriteError(w, http.StatusBadRequest, err.Error())
		return
	}
	h.setAuthCookie(w, resp.Token)
	middleware.WriteJSON(w, http.StatusCreated, resp)
}

func (h *Handler) Login(w http.ResponseWriter, r *http.Request) {
	var req struct {
		Identifier string `json:"identifier"`
		Phone      string `json:"phone"`
		Email      string `json:"email"`
		Password   string `json:"password"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		middleware.WriteError(w, http.StatusBadRequest, "بدنه درخواست نامعتبر است.")
		return
	}

	identifier := req.Identifier
	if identifier == "" {
		if req.Email != "" {
			identifier = req.Email
		} else {
			identifier = req.Phone
		}
	}

	resp, err := h.service.Login(r.Context(), identifier, req.Password)
	if err != nil {
		status := http.StatusUnauthorized
		if errors.Is(err, ErrAccountBlocked) {
			status = http.StatusForbidden
		}
		middleware.WriteError(w, status, err.Error())
		return
	}
	h.setAuthCookie(w, resp.Token)
	middleware.WriteJSON(w, http.StatusOK, resp)
}

func (h *Handler) AdminLogin(w http.ResponseWriter, r *http.Request) {
	var req struct {
		Identifier string `json:"identifier"`
		Password   string `json:"password"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		middleware.WriteError(w, http.StatusBadRequest, "بدنه درخواست نامعتبر است.")
		return
	}

	resp, err := h.service.AdminLogin(r.Context(), req.Identifier, req.Password)
	if err != nil {
		status := http.StatusUnauthorized
		if errors.Is(err, ErrNotAdmin) || errors.Is(err, ErrAccountBlocked) {
			status = http.StatusForbidden
		}
		middleware.WriteError(w, status, err.Error())
		return
	}
	h.setAuthCookie(w, resp.Token)
	middleware.WriteJSON(w, http.StatusOK, resp)
}

func (h *Handler) Me(w http.ResponseWriter, r *http.Request) {
	claims, ok := middleware.GetClaims(r.Context())
	if !ok {
		middleware.WriteError(w, http.StatusUnauthorized, "احراز هویت انجام نشده است.")
		return
	}
	user, err := h.service.Me(r.Context(), claims.UserID)
	if err != nil {
		middleware.WriteError(w, http.StatusNotFound, "کاربر یافت نشد.")
		return
	}
	middleware.WriteJSON(w, http.StatusOK, user)
}

func (h *Handler) Logout(w http.ResponseWriter, _ *http.Request) {
	http.SetCookie(w, &http.Cookie{
		Name:     "auth_token",
		Value:    "",
		Path:     "/",
		HttpOnly: true,
		SameSite: http.SameSiteLaxMode,
		MaxAge:   -1,
	})
	w.WriteHeader(http.StatusNoContent)
}

func (h *Handler) setAuthCookie(w http.ResponseWriter, token string) {
	http.SetCookie(w, &http.Cookie{
		Name:     "auth_token",
		Value:    token,
		Path:     "/",
		HttpOnly: true,
		SameSite: http.SameSiteLaxMode,
		Expires:  time.Now().Add(time.Duration(h.expireHours) * time.Hour),
	})
}
