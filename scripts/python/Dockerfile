FROM mcr.microsoft.com/playwright/python:v1.42.0-jammy

WORKDIR /app

# Support both repository root build context and scripts/python context
COPY scripts/python/requirements.txt* requirements.txt* ./
RUN pip install --no-cache-dir -r requirements.txt

COPY scripts/python/*.py* ./*.py* ./

CMD ["python3", "stealth_collector.py"]
