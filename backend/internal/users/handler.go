package users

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
		middleware.WriteError(w, http.StatusInternalServerError, "خطا در دریافت لیست کاربران.")
		return
	}
	middleware.WriteJSON(w, http.StatusOK, list)
}

func (h *Handler) UpdateRole(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	var req struct {
		Role string `json:"role"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		middleware.WriteError(w, http.StatusBadRequest, "بدنه درخواست نامعتبر است.")
		return
	}

	updated, err := h.service.UpdateRole(r.Context(), id, req.Role)
	if errors.Is(err, ErrInvalidRole) {
		middleware.WriteError(w, http.StatusBadRequest, err.Error())
		return
	}
	if errors.Is(err, ErrNotFound) {
		middleware.WriteError(w, http.StatusNotFound, "کاربر یافت نشد.")
		return
	}
	if err != nil {
		middleware.WriteError(w, http.StatusInternalServerError, "خطا در تغییر نقش کاربر.")
		return
	}
	middleware.WriteJSON(w, http.StatusOK, updated)
}

func (h *Handler) ToggleStatus(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	updated, err := h.service.ToggleStatus(r.Context(), id)
	if errors.Is(err, ErrNotFound) {
		middleware.WriteError(w, http.StatusNotFound, "کاربر یافت نشد.")
		return
	}
	if err != nil {
		middleware.WriteError(w, http.StatusInternalServerError, "خطا در تغییر وضعیت کاربر.")
		return
	}
	middleware.WriteJSON(w, http.StatusOK, updated)
}

func (h *Handler) Delete(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	if err := h.service.Delete(r.Context(), id); err != nil {
		if errors.Is(err, ErrNotFound) {
			middleware.WriteError(w, http.StatusNotFound, "کاربر یافت نشد.")
			return
		}
		middleware.WriteError(w, http.StatusInternalServerError, "خطا در حذف کاربر.")
		return
	}
	middleware.WriteJSON(w, http.StatusOK, map[string]any{"deleted": true, "id": id})
}

func (h *Handler) GetSettings(w http.ResponseWriter, r *http.Request) {
	settings, err := h.service.GetSettings(r.Context())
	if err != nil {
		middleware.WriteError(w, http.StatusInternalServerError, "خطا در دریافت تنظیمات فروشگاه.")
		return
	}
	middleware.WriteJSON(w, http.StatusOK, settings)
}

func (h *Handler) UpdateSettings(w http.ResponseWriter, r *http.Request) {
	var req StoreSettings
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		middleware.WriteError(w, http.StatusBadRequest, "بدنه درخواست نامعتبر است.")
		return
	}
	updated, err := h.service.UpdateSettings(r.Context(), req)
	if err != nil {
		middleware.WriteError(w, http.StatusInternalServerError, "خطا در ذخیره تنظیمات فروشگاه.")
		return
	}
	middleware.WriteJSON(w, http.StatusOK, updated)
}
