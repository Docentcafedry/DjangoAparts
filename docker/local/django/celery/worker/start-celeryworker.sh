#!/bin/bash

set -o errexit
set -o nounset

exec watchfiles --filter python 'celery -A config.celery worker --loglevel=info'