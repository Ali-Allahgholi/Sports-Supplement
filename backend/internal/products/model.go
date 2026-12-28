package products

import "encoding/json"

type Category struct {
	ID        string `json:"id"`
	Title     string `json:"title"`
	Tagline   string `json:"tagline"`
	Status    string `json:"status"`
	SortOrder int    `json:"sortOrder"`
}

type Product struct {
	ID               string          `json:"id"`
	CategoryID       string          `json:"categoryId"`
	CategoryTitle    string          `json:"categoryTitle"`
	Title            json.RawMessage `json:"title"`
	Subtitle         string          `json:"subtitle"`
	Image            string          `json:"image"`
	SKU              string          `json:"sku"`
	PriceNum         int64           `json:"priceNum"`
	Stock            int             `json:"stock"`
	ServingSize      string          `json:"servingSize"`
	ServingsCount    int             `json:"servingsCount"`
	Desc             string          `json:"desc"`
	Ingredients      string          `json:"ingredients"`
	Tags             json.RawMessage `json:"tags"`
	Nutrition        json.RawMessage `json:"nutrition"`
	Sizes            json.RawMessage `json:"sizes"`
	DefaultSizeIndex int             `json:"defaultSizeIndex"`
	Status           string          `json:"status"`
	Featured         bool            `json:"featured"`
}
