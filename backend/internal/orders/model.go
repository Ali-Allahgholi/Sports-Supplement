package orders

type OrderItem struct {
	ID        int64  `json:"id,omitempty"`
	ProductID string `json:"idRef,omitempty"`
	Title     string `json:"title"`
	Size      string `json:"size"`
	Quantity  int    `json:"quantity"`
	PriceNum  int64  `json:"priceNum"`
}

type Order struct {
	ID            string      `json:"id"`
	UserID        string      `json:"userId,omitempty"`
	CustomerName  string      `json:"customerName"`
	Phone         string      `json:"phone"`
	City          string      `json:"city"`
	Address       string      `json:"address"`
	Date          string      `json:"date"`
	Status        string      `json:"status"`
	PaymentMethod string      `json:"paymentMethod"`
	TrackingCode  string      `json:"trackingCode"`
	Items         []OrderItem `json:"items"`
	TotalNum      int64       `json:"totalNum"`
}
