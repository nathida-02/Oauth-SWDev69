#!/bin/sh
set -e

echo "================================="
echo "Running Django migrations..."
echo "================================="

python manage.py migrate --noinput

echo "================================="
echo "Starting Django..."
echo "================================="

exec gunicorn djangoOauth.wsgi:application \
    --bind 0.0.0.0:8000 \
    --workers 2
