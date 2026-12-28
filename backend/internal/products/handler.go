package products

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

func (h *Handler) ListCategories(w http.ResponseWriter, r *http.Request) {
	list, err := h.service.ListCategories(r.Context())
	if err != nil {
		middleware.WriteError(w, http.StatusInternalServerError, "خطا در دریافت دسته‌بندی‌ها.")
		return
	}
	middleware.WriteJSON(w, http.StatusOK, list)
}

func (h *Handler) CreateCategory(w http.ResponseWriter, r *http.Request) {
	var req Category
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		middleware.WriteError(w, http.StatusBadRequest, "بدنه درخواست نامعتبر است.")
		return
	}
	created, err := h.service.CreateCategory(r.Context(), req)
	if err != nil {
		middleware.WriteError(w, http.StatusBadRequest, err.Error())
		return
	}
	middleware.WriteJSON(w, http.StatusCreated, created)
}

func (h *Handler) UpdateCategory(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	var req Category
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		middleware.WriteError(w, http.StatusBadRequest, "بدنه درخواست نامعتبر است.")
		return
	}
	updated, err := h.service.UpdateCategory(r.Context(), id, req)
	if errors.Is(err, ErrNotFound) {
		middleware.WriteError(w, http.StatusNotFound, "دسته‌بندی یافت نشد.")
		return
	}
	if err != nil {
		middleware.WriteError(w, http.StatusBadRequest, err.Error())
		return
	}
	middleware.WriteJSON(w, http.StatusOK, updated)
}

func (h *Handler) DeleteCategory(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	if err := h.service.DeleteCategory(r.Context(), id); err != nil {
		if errors.Is(err, ErrNotFound) {
			middleware.WriteError(w, http.StatusNotFound, "دسته‌بندی یافت نشد.")
			return
		}
		middleware.WriteError(w, http.StatusConflict, "امکان حذف دسته‌بندی دارای محصول وجود ندارد.")
		return
	}
	middleware.WriteJSON(w, http.StatusOK, map[string]any{"deleted": true, "id": id})
}

func (h *Handler) ListProducts(w http.ResponseWriter, r *http.Request) {
	list, err := h.service.ListProducts(r.Context())
	if err != nil {
		middleware.WriteError(w, http.StatusInternalServerError, "خطا در دریافت محصولات.")
		return
	}
	middleware.WriteJSON(w, http.StatusOK, list)
}

func (h *Handler) GetProduct(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	p, err := h.service.GetProductByID(r.Context(), id)
	if errors.Is(err, ErrNotFound) {
		middleware.WriteError(w, http.StatusNotFound, "محصول یافت نشد.")
		return
	}
	if err != nil {
		middleware.WriteError(w, http.StatusInternalServerError, "خطا در دریافت محصول.")
		return
	}
	middleware.WriteJSON(w, http.StatusOK, p)
}

func (h *Handler) CreateProduct(w http.ResponseWriter, r *http.Request) {
	var req Product
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		middleware.WriteError(w, http.StatusBadRequest, "بدنه درخواست نامعتبر است.")
		return
	}
	created, err := h.service.CreateProduct(r.Context(), req)
	if err != nil {
		middleware.WriteError(w, http.StatusBadRequest, err.Error())
		return
	}
	middleware.WriteJSON(w, http.StatusCreated, created)
}

func (h *Handler) UpdateProduct(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	var req Product
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		middleware.WriteError(w, http.StatusBadRequest, "بدنه درخواست نامعتبر است.")
		return
	}
	updated, err := h.service.UpdateProduct(r.Context(), id, req)
	if errors.Is(err, ErrNotFound) {
		middleware.WriteError(w, http.StatusNotFound, "محصول یافت نشد.")
		return
	}
	if err != nil {
		middleware.WriteError(w, http.StatusBadRequest, err.Error())
		return
	}
	middleware.WriteJSON(w, http.StatusOK, updated)
}

func (h *Handler) DeleteProduct(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	if err := h.service.DeleteProduct(r.Context(), id); err != nil {
		if errors.Is(err, ErrNotFound) {
			middleware.WriteError(w, http.StatusNotFound, "محصول یافت نشد.")
			return
		}
		middleware.WriteError(w, http.StatusInternalServerError, "خطا در حذف محصول.")
		return
	}
	middleware.WriteJSON(w, http.StatusOK, map[string]any{"deleted": true, "id": id})
}
