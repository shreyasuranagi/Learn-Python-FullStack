# URLs, Views & Flow (`store`)

## Routes

| App | Feature | Route / URL Path | Pattern Name | View | Template | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `store` | Homepage | `GET /` | `home` | `store.views.home` | `store/templates/home.html` | Static page; no DB |
| `store` | Product listing | `GET /products/` | `product_list` | *Planned* | *Planned* | Will display products |
| `store` | Product detail | `GET /products/<int:id>/` | `product_detail` | *Planned* | *Planned* | Will display one product |
| `users` | Login | `GET /users/login/` | `login` | `users.views.login_view` | `users/templates/login.html` | *Planned* |


## Request Flow
- Homepage: GET / → config/urls.py → store/urls.py → store.views.home() → store/templates/home.html

- Product listing: GET /products/ → config/urls.py → store/urls.py → store.views.product_list() → store/templates/product_list.html