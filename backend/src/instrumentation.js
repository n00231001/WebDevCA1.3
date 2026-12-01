import { register } from "node:module";

// Sends logs, traces and metrics to the address in
// OTEL_EXPORTER_OTLP_ENDPOINT.

// The name the app has in Grafana
process.env.OTEL_SERVICE_NAME ||= "dropbox-api";

// Only the packages this app uses
process.env.OTEL_NODE_ENABLED_INSTRUMENTATIONS ||=
  "http,express,mysql2,aws-sdk,pino,runtime-node";

// Skips checking for Google Cloud and Azure
process.env.OTEL_NODE_RESOURCE_DETECTORS ||=
  "env,host,serviceinstance";

register("@opentelemetry/instrumentation/hook.mjs", import.meta.url);

await import("@opentelemetry/auto-instrumentations-node/register");
