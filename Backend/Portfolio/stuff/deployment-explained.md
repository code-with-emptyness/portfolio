# Backend Production & Server Setup (`gunicorn` + `whitenoise`)

This note explains **why** you need a production server (`gunicorn`) and static file handler (`whitenoise`) before deploying Django.

---

## 1. Why Not `python manage.py runserver` in Production?
`manage.py runserver` is single-threaded and built only for local development:
- It cannot handle concurrent traffic safely.
- It reloads on file changes and exposes debug internals if `DEBUG = True`.

In production, **Gunicorn** (a Python WSGI HTTP server) runs your `Pbackend.wsgi:application` across multiple worker processes:

```bash
## Procfile — tells Render / Railway / Heroku how to boot your Django server
web: gunicorn Pbackend.wsgi:application --bind 0.0.0.0:$PORT
```

---

## 2. Why `whitenoise` + `STATIC_ROOT`?
When `DEBUG = False`, Django stops serving `/admin/` CSS and JS files automatically.
- **`STATIC_ROOT = BASE_DIR / 'staticfiles'`:** Where `python manage.py collectstatic` gathers all Admin & DRF CSS/JS into one folder.
- **`WhiteNoiseMiddleware`:** Lets Gunicorn serve those collected static files directly with gzip/caching—no separate Nginx setup required.

---

## 3. Environment Variables in `Pbackend/settings.py`
Never hardcode production secrets or domains directly in `settings.py`:

```python
## Read from environment in production, with safe defaults for local dev
SECRET_KEY = os.environ.get("DJANGO_SECRET_KEY", "dev-insecure-fallback")
DEBUG = os.environ.get("DJANGO_DEBUG", "True").lower() in ("1", "true", "yes")
ALLOWED_HOSTS = os.environ.get("DJANGO_ALLOWED_HOSTS", "localhost,127.0.0.1").split(",")
CORS_ALLOWED_ORIGINS = os.environ.get(
    "CORS_ALLOWED_ORIGINS",
    "http://localhost:5173,http://127.0.0.1:5173",
).split(",")
```

---

## 4. Commands to Finish & Test Locally

```bash
## 1. Install gunicorn & whitenoise into your .venv (requires internet)
uv pip install --python /home/vijay/CODE/Portfolio/Backend/.venv/bin/python -r requirements.txt

## 2. Collect static files for Django Admin
/home/vijay/CODE/Portfolio/Backend/.venv/bin/python manage.py collectstatic --noinput

## 3. Test running the production server locally
/home/vijay/CODE/Portfolio/Backend/.venv/bin/gunicorn Pbackend.wsgi:application --bind 127.0.0.1:8000
```
