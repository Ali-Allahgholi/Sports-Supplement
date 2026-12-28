package products

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"regexp"
	"strings"
	"time"
)

var slugSanitizer = regexp.MustCompile(`[^a-z0-9-_]+`)

type Service struct {
	repo *Repository
}

func NewService(repo *Repository) *Service {
	return &Service{repo: repo}
}

func (s *Service) ListCategories(ctx context.Context) ([]Category, error) {
	return s.repo.ListCategories(ctx)
}

func (s *Service) CreateCategory(ctx context.Context, c Category) (*Category, error) {
	c.Title = strings.TrimSpace(c.Title)
	if c.Title == "" {
		return nil, errors.New("عنوان دسته‌بندی الزامی است.")
	}
	if strings.TrimSpace(c.ID) == "" {
		c.ID = slugify(c.Title, "cat")
	} else {
		c.ID = slugify(c.ID, "cat")
	}
	if c.Status != "inactive" {
		c.Status = "active"
	}
	if c.SortOrder <= 0 {
		c.SortOrder = 1
	}
	return s.repo.CreateCategory(ctx, c)
}

func (s *Service) UpdateCategory(ctx context.Context, id string, c Category) (*Category, error) {
	c.ID = id
	c.Title = strings.TrimSpace(c.Title)
	if c.Title == "" {
		return nil, errors.New("عنوان دسته‌بندی الزامی است.")
	}
	if c.Status != "inactive" {
		c.Status = "active"
	}
	if c.SortOrder <= 0 {
		c.SortOrder = 1
	}
	return s.repo.UpdateCategory(ctx, c)
}

func (s *Service) DeleteCategory(ctx context.Context, id string) error {
	return s.repo.DeleteCategory(ctx, id)
}

func (s *Service) ListProducts(ctx context.Context) ([]Product, error) {
	return s.repo.ListProducts(ctx)
}

func (s *Service) GetProductByID(ctx context.Context, id string) (*Product, error) {
	return s.repo.GetProductByID(ctx, id)
}

func (s *Service) CreateProduct(ctx context.Context, p Product) (*Product, error) {
	normalizeProduct(&p, "")
	if p.CategoryID == "" {
		return nil, errors.New("انتخاب دسته‌بندی الزامی است.")
	}
	return s.repo.CreateProduct(ctx, p)
}

func (s *Service) UpdateProduct(ctx context.Context, id string, p Product) (*Product, error) {
	normalizeProduct(&p, id)
	if p.CategoryID == "" {
		return nil, errors.New("انتخاب دسته‌بندی الزامی است.")
	}
	return s.repo.UpdateProduct(ctx, p)
}

func (s *Service) DeleteProduct(ctx context.Context, id string) error {
	return s.repo.DeleteProduct(ctx, id)
}

func normalizeProduct(p *Product, id string) {
	if id != "" {
		p.ID = id
	} else if strings.TrimSpace(p.ID) == "" {
		p.ID = fmt.Sprintf("prod-%d", time.Now().UnixNano())
	}
	if strings.TrimSpace(p.Image) == "" {
		p.Image = "/whey-card.jpg"
	}
	p.Title = normalizeTitle(p.Title)
	if len(p.Tags) == 0 {
		p.Tags = json.RawMessage("[]")
	}
	if len(p.Nutrition) == 0 {
		p.Nutrition = json.RawMessage("[]")
	}
	if len(p.Sizes) == 0 {
		p.Sizes = json.RawMessage("[]")
	}
	if p.Status == "inactive" {
		return
	}
	if p.Stock <= 0 {
		p.Status = "out_of_stock"
	} else {
		p.Status = "active"
	}
}

func normalizeTitle(raw json.RawMessage) json.RawMessage {
	if len(raw) == 0 {
		return json.RawMessage(`["محصول جدید",""]`)
	}
	var arr []string
	if err := json.Unmarshal(raw, &arr); err == nil {
		return raw
	}
	var str string
	if err := json.Unmarshal(raw, &str); err == nil {
		words := strings.Fields(str)
		if len(words) == 0 {
			return json.RawMessage(`["",""]`)
		}
		if len(words) == 1 {
			b, _ := json.Marshal([]string{words[0], ""})
			return b
		}
		mid := (len(words) + 1) / 2
		b, _ := json.Marshal([]string{
			strings.Join(words[:mid], " "),
			strings.Join(words[mid:], " "),
		})
		return b
	}
	return json.RawMessage("[]")
}

func slugify(raw, prefix string) string {
	s := strings.ToLower(strings.TrimSpace(raw))
	s = strings.ReplaceAll(s, " ", "-")
	s = slugSanitizer.ReplaceAllString(s, "-")
	s = strings.Trim(s, "-")
	if s == "" {
		return fmt.Sprintf("%s-%d", prefix, time.Now().UnixNano())
	}
	return s
}
