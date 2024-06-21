build:
	docker compose -f local.yml up --build -d

run:
	docker compose -f local.yml up -d 

down:
	docker compose -f local.yml down 

show-logs:
	docker compose -f local.yml logs

show-logs-api:
	docker compose -f local.yml estate_prod_api

makemigrations:
	docker compose -f local.yml run --rm estate_prod_api python manage.py makemigrations

migrate:
	docker compose -f local.yml run --rm estate_prod_api python manage.py migrate

collectstatic:
	docker compose -f local.yml run --rm estate_prod_api python manage.py collectstatic --no-input

superuser:
	docker compose -f local.yml run --rm estate_prod_api python manage.py createsuperuser

db-volume:
	docker volume inspect estate_prod_postgres_data

mailpit-volume:
	docker volume inspect estate_prod_mailpit

estate-db:
	docker compose -f local.yml exec postgres psql --username=root --dbname=apartments

