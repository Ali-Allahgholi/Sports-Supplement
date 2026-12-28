package orders

import (
	"context"
	"errors"
	"fmt"
	"strings"
	"time"
)

var validStatuses = map[string]bool{
	"pending":    true,
	"processing": true,
	"shipped":    true,
	"delivered":  true,
	"cancelled":  true,
}

type Service struct {
	repo *Repository
}

func NewService(repo *Repository) *Service {
	return &Service{repo: repo}
}

func (s *Service) List(ctx context.Context) ([]Order, error) {
	return s.repo.List(ctx)
}

func (s *Service) Create(ctx context.Context, o Order) (*Order, error) {
	if strings.TrimSpace(o.CustomerName) == "" || strings.TrimSpace(o.Phone) == "" {
		return nil, errors.New("نام و شماره تماس مشتری الزامی است.")
	}
	if len(o.Items) == 0 {
		return nil, errors.New("سفارش باید حداقل شامل یک محصول باشد.")
	}
	if strings.TrimSpace(o.ID) == "" {
		o.ID = fmt.Sprintf("ORD-%d", time.Now().Unix())
	}
	if strings.TrimSpace(o.City) == "" {
		o.City = "تهران"
	}
	if strings.TrimSpace(o.Date) == "" {
		o.Date = time.Now().Format("2006/01/02")
	}
	if strings.TrimSpace(o.PaymentMethod) == "" {
		o.PaymentMethod = "پرداخت آنلاین زرین‌پال"
	}
	o.Status = "pending"

	var calcTotal int64
	for i := range o.Items {
		if o.Items[i].Quantity <= 0 {
			o.Items[i].Quantity = 1
		}
		if o.Items[i].ProductID == "" {
			o.Items[i].ProductID = "unknown"
		}
		calcTotal += o.Items[i].PriceNum * int64(o.Items[i].Quantity)
	}
	if o.TotalNum <= 0 {
		o.TotalNum = calcTotal
	}
	return s.repo.Create(ctx, o)
}

func (s *Service) UpdateStatus(ctx context.Context, id, status string, trackingCode *string) (*Order, error) {
	if !validStatuses[status] {
		return nil, errors.New("وضعیت سفارش نامعتبر است.")
	}
	return s.repo.UpdateStatus(ctx, id, status, trackingCode)
}

func (s *Service) Delete(ctx context.Context, id string) error {
	return s.repo.Delete(ctx, id)
}
