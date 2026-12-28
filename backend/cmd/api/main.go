package main

import (
	"context"
	"log"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"sports-supplement-backend/internal/auth"
	"sports-supplement-backend/internal/config"
	"sports-supplement-backend/internal/database"
	"sports-supplement-backend/internal/middleware"
	"sports-supplement-backend/internal/orders"
	"sports-supplement-backend/internal/products"
	"sports-supplement-backend/internal/upload"
	"sports-supplement-backend/internal/users"
)

func main() {
	cfg := config.Load()

	ctx, cancel := context.WithTimeout(context.Background(), 15*time.Second)
	defer cancel()

	pool, err := database.ConnectPostgres(ctx, cfg.DatabaseURL)
	if err != nil {
		log.Fatalf("database connection failed: %v", err)
	}
	defer pool.Close()

	if err := database.RunMigrations(ctx, pool, "./migrations"); err != nil {
		log.Fatalf("migrations failed: %v", err)
	}

	// Repositories
	authRepo := auth.NewRepository(pool)
	productsRepo := products.NewRepository(pool)
	ordersRepo := orders.NewRepository(pool)
	usersRepo := users.NewRepository(pool)

	// Services
	authService := auth.NewService(authRepo, cfg.JWTSecret, cfg.JWTExpireHours)
	productsService := products.NewService(productsRepo)
	ordersService := orders.NewService(ordersRepo)
	usersService := users.NewService(usersRepo)

	// Ensure default admin exists (admin@asnmokamel.ir / admin123)
	if err := authService.SeedDefaultAdmin(ctx); err != nil {
		log.Printf("warning: seed default admin failed: %v", err)
	}

	// Handlers
	authHandler := auth.NewHandler(authService, cfg.JWTExpireHours)
	productsHandler := products.NewHandler(productsService)
	ordersHandler := orders.NewHandler(ordersService)
	usersHandler := users.NewHandler(usersService)
	uploadHandler := upload.NewHandler(cfg.UploadDir, cfg.MaxUploadBytes)

	// Middleware chains
	requireAuth := middleware.Auth(cfg.JWTSecret)
	requireAdmin := func(h http.HandlerFunc) http.Handler {
		return requireAuth(middleware.AdminOnly(h))
	}

	mux := http.NewServeMux()

	// Health check
	mux.HandleFunc("GET /health", func(w http.ResponseWriter, _ *http.Request) {
		middleware.WriteJSON(w, http.StatusOK, map[string]string{"status": "ok"})
	})

	// Static uploads
	_ = os.MkdirAll(cfg.UploadDir, 0o755)
	mux.Handle("GET /uploads/", http.StripPrefix("/uploads/", http.FileServer(http.Dir(cfg.UploadDir))))

	// Auth routes
	mux.HandleFunc("POST /api/v1/auth/register", authHandler.Register)
	mux.HandleFunc("POST /api/v1/auth/login", authHandler.Login)
	mux.HandleFunc("POST /api/v1/auth/admin/login", authHandler.AdminLogin)
	mux.HandleFunc("POST /api/v1/auth/logout", authHandler.Logout)
	mux.Handle("GET /api/v1/auth/me", requireAuth(http.HandlerFunc(authHandler.Me)))

	// Public catalog & checkout routes
	mux.HandleFunc("GET /api/v1/categories", productsHandler.ListCategories)
	mux.HandleFunc("GET /api/v1/products", productsHandler.ListProducts)
	mux.HandleFunc("GET /api/v1/products/{id}", productsHandler.GetProduct)
	mux.HandleFunc("POST /api/v1/orders", ordersHandler.Create)

	// Admin routes (JWT + role == "admin")
	mux.Handle("POST /api/v1/admin/categories", requireAdmin(productsHandler.CreateCategory))
	mux.Handle("PUT /api/v1/admin/categories/{id}", requireAdmin(productsHandler.UpdateCategory))
	mux.Handle("DELETE /api/v1/admin/categories/{id}", requireAdmin(productsHandler.DeleteCategory))

	mux.Handle("POST /api/v1/admin/products", requireAdmin(productsHandler.CreateProduct))
	mux.Handle("PUT /api/v1/admin/products/{id}", requireAdmin(productsHandler.UpdateProduct))
	mux.Handle("DELETE /api/v1/admin/products/{id}", requireAdmin(productsHandler.DeleteProduct))

	mux.Handle("GET /api/v1/admin/orders", requireAdmin(ordersHandler.List))
	mux.Handle("PATCH /api/v1/admin/orders/{id}/status", requireAdmin(ordersHandler.UpdateStatus))
	mux.Handle("DELETE /api/v1/admin/orders/{id}", requireAdmin(ordersHandler.Delete))

	mux.Handle("GET /api/v1/admin/users", requireAdmin(usersHandler.List))
	mux.Handle("PATCH /api/v1/admin/users/{id}/role", requireAdmin(usersHandler.UpdateRole))
	mux.Handle("PATCH /api/v1/admin/users/{id}/status", requireAdmin(usersHandler.ToggleStatus))
	mux.Handle("DELETE /api/v1/admin/users/{id}", requireAdmin(usersHandler.Delete))

	mux.Handle("GET /api/v1/admin/settings", requireAdmin(usersHandler.GetSettings))
	mux.Handle("PUT /api/v1/admin/settings", requireAdmin(usersHandler.UpdateSettings))

	mux.Handle("POST /api/v1/admin/upload", requireAdmin(uploadHandler.UploadImage))

	handler := middleware.CORS(cfg.AllowedOrigins)(mux)

	server := &http.Server{
		Addr:         ":" + cfg.Port,
		Handler:      handler,
		ReadTimeout:  15 * time.Second,
		WriteTimeout: 15 * time.Second,
		IdleTimeout:  60 * time.Second,
	}

	go func() {
		log.Printf("ASN backend listening on http://localhost:%s", cfg.Port)
		if err := server.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			log.Fatalf("server error: %v", err)
		}
	}()

	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)
	<-quit

	shutdownCtx, shutdownCancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer shutdownCancel()
	if err := server.Shutdown(shutdownCtx); err != nil {
		log.Printf("graceful shutdown failed: %v", err)
	}
	log.Println("server stopped cleanly")
}
