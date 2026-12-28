package products

import (
	"context"
	"encoding/json"
	"errors"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
)

var ErrNotFound = errors.New("record not found")

type Repository struct {
	db *pgxpool.Pool
}

func NewRepository(db *pgxpool.Pool) *Repository {
	return &Repository{db: db}
}

// --- Categories ---

func (r *Repository) ListCategories(ctx context.Context) ([]Category, error) {
	rows, err := r.db.Query(ctx, `
		SELECT id, title, tagline, status, sort_order
		FROM categories
		ORDER BY sort_order ASC, created_at ASC
	`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	list := make([]Category, 0)
	for rows.Next() {
		var c Category
		if err := rows.Scan(&c.ID, &c.Title, &c.Tagline, &c.Status, &c.SortOrder); err != nil {
			return nil, err
		}
		list = append(list, c)
	}
	return list, rows.Err()
}

func (r *Repository) CreateCategory(ctx context.Context, c Category) (*Category, error) {
	var out Category
	err := r.db.QueryRow(ctx, `
		INSERT INTO categories (id, title, tagline, status, sort_order)
		VALUES ($1, $2, $3, $4, $5)
		RETURNING id, title, tagline, status, sort_order
	`, c.ID, c.Title, c.Tagline, c.Status, c.SortOrder).Scan(
		&out.ID, &out.Title, &out.Tagline, &out.Status, &out.SortOrder,
	)
	if err != nil {
		return nil, err
	}
	return &out, nil
}

func (r *Repository) UpdateCategory(ctx context.Context, c Category) (*Category, error) {
	var out Category
	err := r.db.QueryRow(ctx, `
		UPDATE categories
		SET title = $2, tagline = $3, status = $4, sort_order = $5, updated_at = NOW()
		WHERE id = $1
		RETURNING id, title, tagline, status, sort_order
	`, c.ID, c.Title, c.Tagline, c.Status, c.SortOrder).Scan(
		&out.ID, &out.Title, &out.Tagline, &out.Status, &out.SortOrder,
	)
	if errors.Is(err, pgx.ErrNoRows) {
		return nil, ErrNotFound
	}
	if err != nil {
		return nil, err
	}
	return &out, nil
}

func (r *Repository) DeleteCategory(ctx context.Context, id string) error {
	tag, err := r.db.Exec(ctx, `DELETE FROM categories WHERE id = $1`, id)
	if err != nil {
		return err
	}
	if tag.RowsAffected() == 0 {
		return ErrNotFound
	}
	return nil
}

// --- Products ---

func (r *Repository) ListProducts(ctx context.Context) ([]Product, error) {
	rows, err := r.db.Query(ctx, `
		SELECT p.id, p.category_id, COALESCE(c.title, ''), p.title, p.subtitle, p.image,
		       COALESCE(p.sku, ''), p.price_num, p.stock, p.serving_size, p.servings_count,
		       p.description, p.ingredients, p.tags, p.nutrition, p.sizes,
		       p.default_size_index, p.status, p.featured
		FROM products p
		LEFT JOIN categories c ON c.id = p.category_id
		ORDER BY p.created_at DESC
	`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	list := make([]Product, 0)
	for rows.Next() {
		p, err := scanProduct(rows)
		if err != nil {
			return nil, err
		}
		list = append(list, p)
	}
	return list, rows.Err()
}

func (r *Repository) GetProductByID(ctx context.Context, id string) (*Product, error) {
	row := r.db.QueryRow(ctx, `
		SELECT p.id, p.category_id, COALESCE(c.title, ''), p.title, p.subtitle, p.image,
		       COALESCE(p.sku, ''), p.price_num, p.stock, p.serving_size, p.servings_count,
		       p.description, p.ingredients, p.tags, p.nutrition, p.sizes,
		       p.default_size_index, p.status, p.featured
		FROM products p
		LEFT JOIN categories c ON c.id = p.category_id
		WHERE p.id = $1
	`, id)
	p, err := scanProduct(row)
	if errors.Is(err, pgx.ErrNoRows) {
		return nil, ErrNotFound
	}
	if err != nil {
		return nil, err
	}
	return &p, nil
}

func (r *Repository) CreateProduct(ctx context.Context, p Product) (*Product, error) {
	var skuArg any
	if p.SKU != "" {
		skuArg = p.SKU
	}
	_, err := r.db.Exec(ctx, `
		INSERT INTO products (
			id, category_id, title, subtitle, image, sku, price_num, stock,
			serving_size, servings_count, description, ingredients,
			tags, nutrition, sizes, default_size_index, status, featured
		) VALUES (
			$1, $2, $3, $4, $5, $6, $7, $8,
			$9, $10, $11, $12,
			$13, $14, $15, $16, $17, $18
		)
	`,
		p.ID, p.CategoryID, p.Title, p.Subtitle, p.Image, skuArg, p.PriceNum, p.Stock,
		p.ServingSize, p.ServingsCount, p.Desc, p.Ingredients,
		p.Tags, p.Nutrition, p.Sizes, p.DefaultSizeIndex, p.Status, p.Featured,
	)
	if err != nil {
		return nil, err
	}
	return r.GetProductByID(ctx, p.ID)
}

func (r *Repository) UpdateProduct(ctx context.Context, p Product) (*Product, error) {
	var skuArg any
	if p.SKU != "" {
		skuArg = p.SKU
	}
	tag, err := r.db.Exec(ctx, `
		UPDATE products
		SET category_id = $2,
		    title = $3,
		    subtitle = $4,
		    image = $5,
		    sku = $6,
		    price_num = $7,
		    stock = $8,
		    serving_size = $9,
		    servings_count = $10,
		    description = $11,
		    ingredients = $12,
		    tags = $13,
		    nutrition = $14,
		    sizes = $15,
		    default_size_index = $16,
		    status = $17,
		    featured = $18,
		    updated_at = NOW()
		WHERE id = $1
	`,
		p.ID, p.CategoryID, p.Title, p.Subtitle, p.Image, skuArg, p.PriceNum, p.Stock,
		p.ServingSize, p.ServingsCount, p.Desc, p.Ingredients,
		p.Tags, p.Nutrition, p.Sizes, p.DefaultSizeIndex, p.Status, p.Featured,
	)
	if err != nil {
		return nil, err
	}
	if tag.RowsAffected() == 0 {
		return nil, ErrNotFound
	}
	return r.GetProductByID(ctx, p.ID)
}

func (r *Repository) DeleteProduct(ctx context.Context, id string) error {
	tag, err := r.db.Exec(ctx, `DELETE FROM products WHERE id = $1`, id)
	if err != nil {
		return err
	}
	if tag.RowsAffected() == 0 {
		return ErrNotFound
	}
	return nil
}

type scanner interface {
	Scan(dest ...any) error
}

func scanProduct(s scanner) (Product, error) {
	var p Product
	var title, tags, nutrition, sizes []byte
	err := s.Scan(
		&p.ID, &p.CategoryID, &p.CategoryTitle, &title, &p.Subtitle, &p.Image,
		&p.SKU, &p.PriceNum, &p.Stock, &p.ServingSize, &p.ServingsCount,
		&p.Desc, &p.Ingredients, &tags, &nutrition, &sizes,
		&p.DefaultSizeIndex, &p.Status, &p.Featured,
	)
	if err != nil {
		return p, err
	}
	p.Title = rawOrDefault(title, "[]")
	p.Tags = rawOrDefault(tags, "[]")
	p.Nutrition = rawOrDefault(nutrition, "[]")
	p.Sizes = rawOrDefault(sizes, "[]")
	return p, nil
}

func rawOrDefault(b []byte, fallback string) json.RawMessage {
	if len(b) == 0 {
		return json.RawMessage(fallback)
	}
	cp := make([]byte, len(b))
	copy(cp, b)
	return json.RawMessage(cp)
}
