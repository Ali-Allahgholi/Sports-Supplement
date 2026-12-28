package orders

import (
	"context"
	"errors"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
)

var ErrNotFound = errors.New("order not found")

type Repository struct {
	db *pgxpool.Pool
}

func NewRepository(db *pgxpool.Pool) *Repository {
	return &Repository{db: db}
}

func (r *Repository) List(ctx context.Context) ([]Order, error) {
	rows, err := r.db.Query(ctx, `
		SELECT id, COALESCE(user_id, ''), customer_name, phone, city, address,
		       order_date, status, payment_method, tracking_code, total_num
		FROM orders
		ORDER BY created_at DESC
	`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	list := make([]Order, 0)
	orderIndex := make(map[string]int)
	for rows.Next() {
		var o Order
		if err := rows.Scan(
			&o.ID, &o.UserID, &o.CustomerName, &o.Phone, &o.City, &o.Address,
			&o.Date, &o.Status, &o.PaymentMethod, &o.TrackingCode, &o.TotalNum,
		); err != nil {
			return nil, err
		}
		o.Items = make([]OrderItem, 0)
		orderIndex[o.ID] = len(list)
		list = append(list, o)
	}
	if err := rows.Err(); err != nil {
		return nil, err
	}

	if len(list) == 0 {
		return list, nil
	}

	itemRows, err := r.db.Query(ctx, `
		SELECT id, order_id, product_id, title, size, quantity, price_num
		FROM order_items
		ORDER BY id ASC
	`)
	if err != nil {
		return nil, err
	}
	defer itemRows.Close()

	for itemRows.Next() {
		var item OrderItem
		var orderID string
		if err := itemRows.Scan(
			&item.ID, &orderID, &item.ProductID, &item.Title, &item.Size, &item.Quantity, &item.PriceNum,
		); err != nil {
			return nil, err
		}
		if idx, ok := orderIndex[orderID]; ok {
			list[idx].Items = append(list[idx].Items, item)
		}
	}
	return list, itemRows.Err()
}

func (r *Repository) GetByID(ctx context.Context, id string) (*Order, error) {
	var o Order
	err := r.db.QueryRow(ctx, `
		SELECT id, COALESCE(user_id, ''), customer_name, phone, city, address,
		       order_date, status, payment_method, tracking_code, total_num
		FROM orders WHERE id = $1
	`, id).Scan(
		&o.ID, &o.UserID, &o.CustomerName, &o.Phone, &o.City, &o.Address,
		&o.Date, &o.Status, &o.PaymentMethod, &o.TrackingCode, &o.TotalNum,
	)
	if errors.Is(err, pgx.ErrNoRows) {
		return nil, ErrNotFound
	}
	if err != nil {
		return nil, err
	}

	rows, err := r.db.Query(ctx, `
		SELECT id, product_id, title, size, quantity, price_num
		FROM order_items WHERE order_id = $1 ORDER BY id ASC
	`, id)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	o.Items = make([]OrderItem, 0)
	for rows.Next() {
		var item OrderItem
		if err := rows.Scan(&item.ID, &item.ProductID, &item.Title, &item.Size, &item.Quantity, &item.PriceNum); err != nil {
			return nil, err
		}
		o.Items = append(o.Items, item)
	}
	return &o, rows.Err()
}

func (r *Repository) Create(ctx context.Context, o Order) (*Order, error) {
	tx, err := r.db.Begin(ctx)
	if err != nil {
		return nil, err
	}
	defer func() { _ = tx.Rollback(ctx) }()

	var userArg any
	if o.UserID != "" {
		userArg = o.UserID
	}

	_, err = tx.Exec(ctx, `
		INSERT INTO orders (
			id, user_id, customer_name, phone, city, address,
			order_date, status, payment_method, tracking_code, total_num
		) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
	`, o.ID, userArg, o.CustomerName, o.Phone, o.City, o.Address,
		o.Date, o.Status, o.PaymentMethod, o.TrackingCode, o.TotalNum)
	if err != nil {
		return nil, err
	}

	for _, item := range o.Items {
		_, err = tx.Exec(ctx, `
			INSERT INTO order_items (order_id, product_id, title, size, quantity, price_num)
			VALUES ($1, $2, $3, $4, $5, $6)
		`, o.ID, item.ProductID, item.Title, item.Size, item.Quantity, item.PriceNum)
		if err != nil {
			return nil, err
		}
	}

	if o.UserID != "" {
		_, _ = tx.Exec(ctx, `
			UPDATE users
			SET orders_count = orders_count + 1,
			    total_spent = total_spent + $2,
			    updated_at = NOW()
			WHERE id = $1
		`, o.UserID, o.TotalNum)
	}

	if err := tx.Commit(ctx); err != nil {
		return nil, err
	}

	return r.GetByID(ctx, o.ID)
}

func (r *Repository) UpdateStatus(ctx context.Context, id, status string, trackingCode *string) (*Order, error) {
	var err error
	var tagRows int64
	if trackingCode != nil {
		tag, execErr := r.db.Exec(ctx, `
			UPDATE orders
			SET status = $2, tracking_code = $3, updated_at = NOW()
			WHERE id = $1
		`, id, status, *trackingCode)
		err = execErr
		tagRows = tag.RowsAffected()
	} else {
		tag, execErr := r.db.Exec(ctx, `
			UPDATE orders
			SET status = $2, updated_at = NOW()
			WHERE id = $1
		`, id, status)
		err = execErr
		tagRows = tag.RowsAffected()
	}
	if err != nil {
		return nil, err
	}
	if tagRows == 0 {
		return nil, ErrNotFound
	}
	return r.GetByID(ctx, id)
}

func (r *Repository) Delete(ctx context.Context, id string) error {
	tag, err := r.db.Exec(ctx, `DELETE FROM orders WHERE id = $1`, id)
	if err != nil {
		return err
	}
	if tag.RowsAffected() == 0 {
		return ErrNotFound
	}
	return nil
}
