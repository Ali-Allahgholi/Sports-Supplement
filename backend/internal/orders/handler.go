package orders

import (
	"encoding/json"
	"errors"
	"net/http"

	"sports-supplement-backend/internal/middleware"
)

type Handler struct {
	service *Service
}

func NewHandler(service *Service) *Handler {
	return &Handler{service: service}
}

func (h *Handler) List(w http.ResponseWriter, r *http.Request) {
	list, err := h.service.List(r.Context())
	if err != nil {
		middleware.WriteError(w, http.StatusInternalServerError, "خطا در دریافت سفارش‌ها.")
		return
	}
	middleware.WriteJSON(w, http.StatusOK, list)
}

func (h *Handler) Create(w http.ResponseWriter, r *http.Request) {
	var req Order
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		middleware.WriteError(w, http.StatusBadRequest, "بدنه درخواست نامعتبر است.")
		return
	}
	if claims, ok := middleware.GetClaims(r.Context()); ok && req.UserID == "" {
		req.UserID = claims.UserID
	}
	created, err := h.service.Create(r.Context(), req)
	if err != nil {
		middleware.WriteError(w, http.StatusBadRequest, err.Error())
		return
	}
	middleware.WriteJSON(w, http.StatusCreated, created)
}

func (h *Handler) UpdateStatus(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	var req struct {
		Status       string  `json:"status"`
		TrackingCode *string `json:"trackingCode"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		middleware.WriteError(w, http.StatusBadRequest, "بدنه درخواست نامعتبر است.")
		return
	}

	updated, err := h.service.UpdateStatus(r.Context(), id, req.Status, req.TrackingCode)
	if errors.Is(err, ErrNotFound) {
		middleware.WriteError(w, http.StatusNotFound, "سفارش یافت نشد.")
		return
	}
	if err != nil {
		middleware.WriteError(w, http.StatusBadRequest, err.Error())
		return
	}
	middleware.WriteJSON(w, http.StatusOK, updated)
}

func (h *Handler) Delete(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	if err := h.service.Delete(r.Context(), id); err != nil {
		if errors.Is(err, ErrNotFound) {
			middleware.WriteError(w, http.StatusNotFound, "سفارش یافت نشد.")
			return
		}
		middleware.WriteError(w, http.StatusInternalServerError, "خطا در حذف سفارش.")
		return
	}
	middleware.WriteJSON(w, http.StatusOK, map[string]any{"deleted": true, "id": id})
}
