package auth

import (
	"context"
	"errors"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"

	"sports-supplement-backend/internal/users"
)

var ErrNotFound = errors.New("user not found")

type Repository struct {
	db *pgxpool.Pool
}

func NewRepository(db *pgxpool.Pool) *Repository {
	return &Repository{db: db}
}

func (r *Repository) FindByIdentifier(ctx context.Context, identifier string) (*users.User, error) {
	var u users.User
	err := r.db.QueryRow(ctx, `
		SELECT id, name, phone, COALESCE(email, ''), password_hash, address,
		       role, status, title, orders_count, total_spent, joined_at
		FROM users
		WHERE LOWER(COALESCE(email, '')) = LOWER($1) OR phone = $1
		LIMIT 1
	`, identifier).Scan(
		&u.ID, &u.Name, &u.Phone, &u.Email, &u.PasswordHash, &u.Address,
		&u.Role, &u.Status, &u.Title, &u.OrdersCount, &u.TotalSpent, &u.JoinedAt,
	)
	if errors.Is(err, pgx.ErrNoRows) {
		return nil, ErrNotFound
	}
	if err != nil {
		return nil, err
	}
	return &u, nil
}

func (r *Repository) FindByID(ctx context.Context, id string) (*users.User, error) {
	var u users.User
	err := r.db.QueryRow(ctx, `
		SELECT id, name, phone, COALESCE(email, ''), address,
		       role, status, title, orders_count, total_spent, joined_at
		FROM users
		WHERE id = $1
	`, id).Scan(
		&u.ID, &u.Name, &u.Phone, &u.Email, &u.Address,
		&u.Role, &u.Status, &u.Title, &u.OrdersCount, &u.TotalSpent, &u.JoinedAt,
	)
	if errors.Is(err, pgx.ErrNoRows) {
		return nil, ErrNotFound
	}
	if err != nil {
		return nil, err
	}
	return &u, nil
}

func (r *Repository) Create(ctx context.Context, u users.User) (*users.User, error) {
	var created users.User
	var emailArg any
	if u.Email != "" {
		emailArg = u.Email
	}

	err := r.db.QueryRow(ctx, `
		INSERT INTO users (id, name, phone, email, password_hash, address, role, status, title, joined_at)
		VALUES ($1, $2, $3, $4, $5, $6, $7, 'active', $8, $9)
		RETURNING id, name, phone, COALESCE(email, ''), address,
		          role, status, title, orders_count, total_spent, joined_at
	`, u.ID, u.Name, u.Phone, emailArg, u.PasswordHash, u.Address, u.Role, u.Title, u.JoinedAt).Scan(
		&created.ID, &created.Name, &created.Phone, &created.Email, &created.Address,
		&created.Role, &created.Status, &created.Title, &created.OrdersCount, &created.TotalSpent, &created.JoinedAt,
	)
	if err != nil {
		return nil, err
	}
	return &created, nil
}

func (r *Repository) EnsureDefaultAdmin(ctx context.Context, id, name, phone, email, passwordHash, title string) error {
	_, err := r.db.Exec(ctx, `
		INSERT INTO users (id, name, phone, email, password_hash, role, status, title, joined_at)
		VALUES ($1, $2, $3, $4, $5, 'admin', 'active', $6, '۱۴۰۵/۰۱/۰۱')
		ON CONFLICT (id) DO NOTHING
	`, id, name, phone, email, passwordHash, title)
	return err
}
