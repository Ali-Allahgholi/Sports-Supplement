package users

import (
	"context"
	"errors"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
)

var ErrNotFound = errors.New("user not found")

type Repository struct {
	db *pgxpool.Pool
}

func NewRepository(db *pgxpool.Pool) *Repository {
	return &Repository{db: db}
}

func (r *Repository) List(ctx context.Context) ([]User, error) {
	rows, err := r.db.Query(ctx, `
		SELECT id, name, phone, COALESCE(email, ''), address, role, status, title,
		       orders_count, total_spent, joined_at
		FROM users
		ORDER BY created_at DESC
	`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	list := make([]User, 0)
	for rows.Next() {
		var u User
		if err := rows.Scan(
			&u.ID, &u.Name, &u.Phone, &u.Email, &u.Address,
			&u.Role, &u.Status, &u.Title, &u.OrdersCount, &u.TotalSpent, &u.JoinedAt,
		); err != nil {
			return nil, err
		}
		list = append(list, u)
	}
	return list, rows.Err()
}

func (r *Repository) GetByID(ctx context.Context, id string) (*User, error) {
	var u User
	err := r.db.QueryRow(ctx, `
		SELECT id, name, phone, COALESCE(email, ''), address, role, status, title,
		       orders_count, total_spent, joined_at
		FROM users WHERE id = $1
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

func (r *Repository) UpdateRole(ctx context.Context, id, role string) (*User, error) {
	var u User
	err := r.db.QueryRow(ctx, `
		UPDATE users
		SET role = $2, updated_at = NOW()
		WHERE id = $1
		RETURNING id, name, phone, COALESCE(email, ''), address, role, status, title,
		          orders_count, total_spent, joined_at
	`, id, role).Scan(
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

func (r *Repository) ToggleStatus(ctx context.Context, id string) (*User, error) {
	var u User
	err := r.db.QueryRow(ctx, `
		UPDATE users
		SET status = CASE WHEN status = 'active' THEN 'blocked' ELSE 'active' END,
		    updated_at = NOW()
		WHERE id = $1
		RETURNING id, name, phone, COALESCE(email, ''), address, role, status, title,
		          orders_count, total_spent, joined_at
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

func (r *Repository) Delete(ctx context.Context, id string) error {
	tag, err := r.db.Exec(ctx, `DELETE FROM users WHERE id = $1`, id)
	if err != nil {
		return err
	}
	if tag.RowsAffected() == 0 {
		return ErrNotFound
	}
	return nil
}

func (r *Repository) GetSettings(ctx context.Context) (*StoreSettings, error) {
	var s StoreSettings
	err := r.db.QueryRow(ctx, `
		SELECT store_name, store_tagline, support_phone, support_email, address,
		       free_shipping_threshold, shipping_cost, tax_percent,
		       maintenance_mode, allow_guest_checkout
		FROM store_settings WHERE id = 1
	`).Scan(
		&s.StoreName, &s.StoreTagline, &s.SupportPhone, &s.SupportEmail, &s.Address,
		&s.FreeShippingThreshold, &s.ShippingCost, &s.TaxPercent,
		&s.MaintenanceMode, &s.AllowGuestCheckout,
	)
	if err != nil {
		return nil, err
	}
	return &s, nil
}

func (r *Repository) UpdateSettings(ctx context.Context, s StoreSettings) (*StoreSettings, error) {
	var out StoreSettings
	err := r.db.QueryRow(ctx, `
		UPDATE store_settings
		SET store_name = $1,
		    store_tagline = $2,
		    support_phone = $3,
		    support_email = $4,
		    address = $5,
		    free_shipping_threshold = $6,
		    shipping_cost = $7,
		    tax_percent = $8,
		    maintenance_mode = $9,
		    allow_guest_checkout = $10,
		    updated_at = NOW()
		WHERE id = 1
		RETURNING store_name, store_tagline, support_phone, support_email, address,
		          free_shipping_threshold, shipping_cost, tax_percent,
		          maintenance_mode, allow_guest_checkout
	`,
		s.StoreName, s.StoreTagline, s.SupportPhone, s.SupportEmail, s.Address,
		s.FreeShippingThreshold, s.ShippingCost, s.TaxPercent,
		s.MaintenanceMode, s.AllowGuestCheckout,
	).Scan(
		&out.StoreName, &out.StoreTagline, &out.SupportPhone, &out.SupportEmail, &out.Address,
		&out.FreeShippingThreshold, &out.ShippingCost, &out.TaxPercent,
		&out.MaintenanceMode, &out.AllowGuestCheckout,
	)
	if err != nil {
		return nil, err
	}
	return &out, nil
}
