package upload

import (
	"fmt"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"time"

	"sports-supplement-backend/internal/middleware"
)

var allowedExt = map[string]bool{
	".jpg":  true,
	".jpeg": true,
	".png":  true,
	".webp": true,
}

type Handler struct {
	uploadDir string
	maxBytes  int64
}

func NewHandler(uploadDir string, maxBytes int64) *Handler {
	return &Handler{
		uploadDir: uploadDir,
		maxBytes:  maxBytes,
	}
}

func (h *Handler) UploadImage(w http.ResponseWriter, r *http.Request) {
	r.Body = http.MaxBytesReader(w, r.Body, h.maxBytes)
	if err := r.ParseMultipartForm(h.maxBytes); err != nil {
		middleware.WriteError(w, http.StatusBadRequest, "حجم فایل بیشتر از حد مجاز است.")
		return
	}

	file, header, err := r.FormFile("file")
	if err != nil {
		middleware.WriteError(w, http.StatusBadRequest, "فایل تصویر ارسال نشده است (فیلد file).")
		return
	}
	defer file.Close()

	ext := strings.ToLower(filepath.Ext(header.Filename))
	if !allowedExt[ext] {
		middleware.WriteError(w, http.StatusBadRequest, "فقط فرمت‌های jpg, jpeg, png و webp مجاز هستند.")
		return
	}

	if err := os.MkdirAll(h.uploadDir, 0o755); err != nil {
		middleware.WriteError(w, http.StatusInternalServerError, "خطا در آماده‌سازی پوشه آپلود.")
		return
	}

	filename := fmt.Sprintf("img-%d%s", time.Now().UnixNano(), ext)
	dstPath := filepath.Join(h.uploadDir, filename)

	dst, err := os.Create(dstPath)
	if err != nil {
		middleware.WriteError(w, http.StatusInternalServerError, "خطا در ذخیره فایل.")
		return
	}
	defer dst.Close()

	if _, err := io.Copy(dst, file); err != nil {
		middleware.WriteError(w, http.StatusInternalServerError, "خطا در نوشتن فایل روی دیسک.")
		return
	}

	middleware.WriteJSON(w, http.StatusCreated, map[string]string{
		"filename": filename,
		"url":      "/uploads/" + filename,
	})
}
