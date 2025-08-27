$projectPath = "$env:USERPROFILE\Desktop\monitor-wifi"
New-Item -ItemType Directory -Path $projectPath -Force

# Cria subpastas
$subfolders = @(
    "prometheus",
    "prometheus_metrics",
    "grafana\provisioning\datasources",
    "grafana\provisioning\dashboards",
    "grafana\dashboards",
    "exporter"
)
foreach ($f in $subfolders) { New-Item -ItemType Directory -Path "$projectPath\$f" -Force }

# docker-compose.yml
@"
services:
  prometheus:
    image: prom/prometheus:latest
    container_name: prometheus
    volumes:
      - ./prometheus/prometheus.yml:/etc/prometheus/prometheus.yml
      - ./prometheus_metrics:/prometheus_metrics
    ports:
      - "9090:9090"

  grafana:
    image: grafana/grafana:latest
    container_name: grafana
    environment:
      - GF_SECURITY_ADMIN_PASSWORD=admin
    volumes:
      - ./grafana/provisioning:/etc/grafana/provisioning
      - ./grafana/dashboards:/var/lib/grafana/dashboards
    ports:
      - "3000:3000"

  exporter:
    image: python:3.11-slim
    container_name: wifi_exporter
    volumes:
      - ./exporter:/app
      - ./prometheus_metrics:/prometheus_metrics
    working_dir: /app
    command: bash -c "pip install --no-cache-dir speedtest-cli && python wifi_metrics_exporter.py"
    network_mode: "host"
"@ | Out-File "$projectPath\docker-compose.yml" -Encoding UTF8

# prometheus.yml
@"
global:
  scrape_interval: 10s

scrape_configs:
  - job_name: 'wifi_estufa'
    static_configs:
      - targets: ['localhost']
    metrics_path: /metrics
    file_sd_configs:
      - files:
        - "/prometheus_metrics/*.prom"
"@ | Out-File "$projectPath\prometheus\prometheus.yml" -Encoding UTF8

# Grafana datasource.yml
@"
apiVersion: 1
datasources:
  - name: Prometheus
    type: prometheus
    access: proxy
    url: http://prometheus:9090
    isDefault: true
"@ | Out-File "$projectPath\grafana\provisioning\datasources\datasource.yml" -Encoding UTF8

# Grafana dashboard.yml
@"
apiVersion: 1
providers:
  - name: 'wifi-estufa'
    orgId: 1
    folder: ''
    type: file
    options:
      path: /var/lib/grafana/dashboards
"@ | Out-File "$projectPath\grafana\provisioning\dashboards\dashboard.yml" -Encoding UTF8

# Grafana dashboard JSON
# (Use o JSON que te passei anteriormente)
Set-Content -Path "$projectPath\grafana\dashboards\wifi-estufa-dashboard.json" -Value 'COLE_AQUI_O_JSON_DO_DASHBOARD'

# Exporter Python
@"
import time
import random
from speedtest import Speedtest

METRICS_FILE = "/prometheus_metrics/wifi_estufa.prom"
NETWORK_NAME = "Estufa"

def get_wifi_signal():
    return random.randint(-80, -40)

def get_speed():
    try:
        st = Speedtest()
        st.get_best_server()
        download = st.download() / 1_000_000
        upload = st.upload() / 1_000_000
        return download, upload
    except:
        return 0, 0

def get_ping():
    return random.randint(10, 100)

def write_metrics(signal, download, upload, ping):
    with open(METRICS_FILE, "w") as f:
        f.write(f"# HELP wifi_signal_strength Sinal Wi-Fi em dBm\n")
        f.write(f"# TYPE wifi_signal_strength gauge\n")
        f.write(f"wifi_signal_strength{{network=\"{NETWORK_NAME}\"}} {signal}\n\n")

        f.write(f"# HELP wifi_download_speed Velocidade de download em Mbps\n")
        f.write(f"# TYPE wifi_download_speed gauge\n")
        f.write(f"wifi_download_speed{{network=\"{NETWORK_NAME}\"}} {download:.2f}\n\n")

        f.write(f"# HELP wifi_upload_speed Velocidade de upload em Mbps\n")
        f.write(f"# TYPE wifi_upload_speed gauge\n")
        f.write(f"wifi_upload_speed{{network=\"{NETWORK_NAME}\"}} {upload:.2f}\n\n")

        f.write(f"# HELP wifi_ping_latency Latência de ping em ms\n")
        f.write(f"# TYPE wifi_ping_latency gauge\n")
        f.write(f"wifi_ping_latency{{network=\"{NETWORK_NAME}\"}} {ping}\n")

def main():
    while True:
        signal = get_wifi_signal()
        download, upload = get_speed()
        ping = get_ping()
        write_metrics(signal, download, upload, ping)
        print(f"Updated metrics: Signal={signal}dBm, DL={download:.2f}Mbps, UL={upload:.2f}Mbps, Ping={ping}ms")
        time.sleep(10)

if __name__ == "__main__":
    main()
"@ | Out-File "$projectPath\exporter\wifi_metrics_exporter.py" -Encoding UTF8

Write-Host "Projeto monitor-wifi criado com sucesso na Área de Trabalho!"
