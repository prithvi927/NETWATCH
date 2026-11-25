
function ResultPanel({ result }) {

  if (!result) return null

  const metrics = [
    ["IP Address", result.ip_address],
    ["Country", result.country],
    ["City", result.city],
    ["Latitude", result.latitude],
    ["Longitude", result.longitude],
    ["DNS Lookup", result.dns_lookup_ms, "ms"],
    ["TCP Connection", result.tcp_connect_ms, "ms"],
    ["TLS Handshake", result.tls_handshake_ms, "ms"],
    ["HTTP Server First Byte", result.http_server_first_byte_ms, "ms"],
    ["Time to First Byte (TTFB)", result.TTFB_ms, "ms"],
  ]

  return (
    <div className="result-panel-content">

      <div className="result-panel-heading">
        <h2>Network Diagnostics</h2>
        <span>{result.status}</span>
      </div>

      <div className="result-grade">
        <span>Performance Grade</span>
        <strong>{result.grade}</strong>
      </div>

      <div className="metrics-grid">

        {metrics.map(([label, value, unit]) => (
          <div className="metric-card" key={label}>
            <span>{label}</span>
            <strong>
              {value ?? "N/A"}
              {value != null && unit ? ` ${unit}` : ""}
            </strong>
          </div>
        ))}

      </div>

    </div>
  )
}

export default ResultPanel



















// function ResultPanel({ result }) {

//   if (!result) return null

//   return (

//     <div>

//       RESULT PANEL

//     </div>

//   )
// }

// export default ResultPanel