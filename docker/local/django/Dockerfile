FROM python:3.12.2-slim-bookworm

ARG APP_HOME=/app

ARG BUILD_ENVIRONMENT=local

WORKDIR /app

ENV PYTHONDONTWRITEBYTECODE 1

ENV PYTHONUNBUFFERED 1


RUN addgroup --system django && \
  adduser --system --ingroup django django && \
  mkdir -p ${APP_HOME}/staticfiles && \
  chown django:django ${APP_HOME}/staticfiles && \
  chmod 775 ${APP_HOME}/staticfiles

RUN apt-get update && apt-get install --no-install-recommends -y \
  build-essential \
  libpq-dev


RUN apt-get update && apt-get install --no-install-recommends -y \  
    sudo git bash-completion nano ssh

RUN pip install --upgrade pip 

COPY ./requirements .

COPY --chown=django:django ./docker/local/django/entrypoint.sh /entrypoint
RUN sed -i 's/\r$//g' /entrypoint
RUN chmod +x /entrypoint

COPY --chown=django:django ./docker/local/django/start.sh /start
RUN sed -i 's/\r$//g' /start
RUN chmod +x /start

COPY --chown=django:django ./docker/local/django/celery/beat/start-celerybeat.sh /start-celerybeat
RUN sed -i 's/\r$//g' /start-celerybeat
RUN chmod +x /start-celerybeat

COPY --chown=django:django ./docker/local/django/celery/worker/start-celeryworker.sh /start-celeryworker
RUN sed -i 's/\r$//g' /start-celeryworker
RUN chmod +x /start-celeryworker

COPY --chown=django:django ./docker/local/django/celery/flower/start-flower.sh /start-flower
RUN sed -i 's/\r$//g' /start-flower
RUN chmod +x /start-flower

COPY --chown=django:django . .

RUN chown django:django ${APP_HOME}


RUN pip install -r ${BUILD_ENVIRONMENT}.txt

USER django

EXPOSE 8000


ENTRYPOINT [ "/entrypoint" ]

