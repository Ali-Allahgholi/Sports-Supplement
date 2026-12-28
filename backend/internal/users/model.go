package users

type User struct {
	ID           string `json:"id"`
	Name         string `json:"name"`
	Phone        string `json:"phone"`
	Email        string `json:"email"`
	PasswordHash string `json:"-"`
	Address      string `json:"address"`
	Role         string `json:"role"`
	Status       string `json:"status"`
	Title        string `json:"title,omitempty"`
	OrdersCount  int    `json:"ordersCount"`
	TotalSpent   int64  `json:"totalSpent"`
	JoinedAt     string `json:"joinedAt"`
}

type StoreSettings struct {
	StoreName             string  `json:"storeName"`
	StoreTagline          string  `json:"storeTagline"`
	SupportPhone          string  `json:"supportPhone"`
	SupportEmail          string  `json:"supportEmail"`
	Address               string  `json:"address"`
	FreeShippingThreshold int64   `json:"freeShippingThreshold"`
	ShippingCost          int64   `json:"shippingCost"`
	TaxPercent            float64 `json:"taxPercent"`
	MaintenanceMode       bool    `json:"maintenanceMode"`
	AllowGuestCheckout    bool    `json:"allowGuestCheckout"`
}
