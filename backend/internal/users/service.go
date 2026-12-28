package users

import (
	"context"
	"errors"
)

var ErrInvalidRole = errors.New("نقش انتخاب‌شده معتبر نیست")

type Service struct {
	repo *Repository
}

func NewService(repo *Repository) *Service {
	return &Service{repo: repo}
}

func (s *Service) List(ctx context.Context) ([]User, error) {
	return s.repo.List(ctx)
}

func (s *Service) UpdateRole(ctx context.Context, id, role string) (*User, error) {
	if role != "user" && role != "admin" {
		return nil, ErrInvalidRole
	}
	return s.repo.UpdateRole(ctx, id, role)
}

func (s *Service) ToggleStatus(ctx context.Context, id string) (*User, error) {
	return s.repo.ToggleStatus(ctx, id)
}

func (s *Service) Delete(ctx context.Context, id string) error {
	return s.repo.Delete(ctx, id)
}

func (s *Service) GetSettings(ctx context.Context) (*StoreSettings, error) {
	return s.repo.GetSettings(ctx)
}

func (s *Service) UpdateSettings(ctx context.Context, settings StoreSettings) (*StoreSettings, error) {
	return s.repo.UpdateSettings(ctx, settings)
}
