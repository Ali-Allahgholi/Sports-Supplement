package auth

import (
	"context"
	"errors"
	"fmt"
	"strings"
	"time"

	"golang.org/x/crypto/bcrypt"

	"sports-supplement-backend/internal/middleware"
	"sports-supplement-backend/internal/users"
)

var (
	ErrInvalidCredentials = errors.New("نام کاربری یا رمز عبور اشتباه است.")
	ErrAccountBlocked     = errors.New("این حساب کاربری مسدود شده است.")
	ErrNotAdmin           = errors.New("این حساب دسترسی مدیریت ندارد.")
)

type AuthResponse struct {
	Token string     `json:"token"`
	User  users.User `json:"user"`
}

type Service struct {
	repo           *Repository
	jwtSecret      string
	jwtExpireHours int
}

func NewService(repo *Repository, jwtSecret string, jwtExpireHours int) *Service {
	return &Service{
		repo:           repo,
		jwtSecret:      jwtSecret,
		jwtExpireHours: jwtExpireHours,
	}
}

func (s *Service) SeedDefaultAdmin(ctx context.Context) error {
	hash, err := bcrypt.GenerateFromPassword([]byte("admin123"), bcrypt.DefaultCost)
	if err != nil {
		return err
	}
	return s.repo.EnsureDefaultAdmin(
		ctx,
		"admin-1",
		"علی الله‌قلی",
		"09120000000",
		"admin@asnmokamel.ir",
		string(hash),
		"مدیر ارشد فروشگاه",
	)
}

func (s *Service) Register(ctx context.Context, name, phone, email, password string) (*AuthResponse, error) {
	phone = strings.TrimSpace(phone)
	email = strings.ToLower(strings.TrimSpace(email))
	if name == "" || phone == "" || len(password) < 6 {
		return nil, errors.New("اطلاعات ثبت‌نام کامل نیست (رمز عبور حداقل ۶ کاراکتر).")
	}

	hash, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)
	if err != nil {
		return nil, err
	}

	u, err := s.repo.Create(ctx, users.User{
		ID:           fmt.Sprintf("u-%d", time.Now().UnixNano()),
		Name:         strings.TrimSpace(name),
		Phone:        phone,
		Email:        email,
		PasswordHash: string(hash),
		Role:         "user",
		JoinedAt:     time.Now().Format("2006/01/02"),
	})
	if err != nil {
		return nil, errors.New("شماره موبایل یا ایمیل قبلاً ثبت شده است.")
	}

	return s.buildResponse(u)
}

func (s *Service) Login(ctx context.Context, identifier, password string) (*AuthResponse, error) {
	id := strings.TrimSpace(identifier)
	if id == "" || password == "" {
		return nil, ErrInvalidCredentials
	}

	u, err := s.repo.FindByIdentifier(ctx, id)
	if err != nil {
		return nil, ErrInvalidCredentials
	}
	if u.Status == "blocked" {
		return nil, ErrAccountBlocked
	}
	if err := bcrypt.CompareHashAndPassword([]byte(u.PasswordHash), []byte(password)); err != nil {
		return nil, ErrInvalidCredentials
	}

	return s.buildResponse(u)
}

func (s *Service) AdminLogin(ctx context.Context, identifier, password string) (*AuthResponse, error) {
	resp, err := s.Login(ctx, identifier, password)
	if err != nil {
		return nil, err
	}
	if resp.User.Role != "admin" {
		return nil, ErrNotAdmin
	}
	return resp, nil
}

func (s *Service) Me(ctx context.Context, userID string) (*users.User, error) {
	return s.repo.FindByID(ctx, userID)
}

func (s *Service) buildResponse(u *users.User) (*AuthResponse, error) {
	token, err := middleware.GenerateToken(s.jwtSecret, u.ID, u.Role, u.Email, s.jwtExpireHours)
	if err != nil {
		return nil, err
	}
	u.PasswordHash = ""
	return &AuthResponse{
		Token: token,
		User:  *u,
	}, nil
}
