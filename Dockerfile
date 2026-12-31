FROM python:3.13-alpine

RUN pip install --no-cache-dir reportlab==4.4.6

WORKDIR /app

COPY server.py /app/server.py
COPY index.html /app/index.html
COPY css/ /app/css/
COPY js/ /app/js/
COPY img/ /app/img/
COPY vendor/ /app/vendor/

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD python -c "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8080/', timeout=3)" || exit 1

CMD ["python", "server.py"]
