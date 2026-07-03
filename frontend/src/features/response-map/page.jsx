import { useEffect, useState } from "react"
import { getWebsiteUrl } from "../../app/state/website"
import { analyzeWebsite } from "./api/analyze"
import Globe from "./components/Globe"
import ResultPanel from "./components/ResultPanel"
import "./ResponseMap.css"

function ResponseMapPage() {

  const websiteUrl = getWebsiteUrl()

  const [result, setResult] = useState(null)

  const [showResultPanel, setShowResultPanel] = useState(false)

  useEffect(() => {

    async function runAnalysis() {

      const data = await analyzeWebsite(websiteUrl)

      setResult(data)
    }

    runAnalysis()

  }, [])

  return (
  <div className="response-map-page">

    <header className="response-map-header">

      <h1>Response Map</h1>

      <p>{websiteUrl}</p>

    </header>

    <main className="response-map-content">

      <section
        className={
          showResultPanel
            ? "globe-container shifted"
            : "globe-container"
        }
      >

        <Globe
          result={result}
          onAnimationComplete={() =>
            setShowResultPanel(true)
          }
        />

      </section>

      <section
        className={
          showResultPanel
            ? "result-panel visible"
            : "result-panel"
        }
      >

       <ResultPanel result={result} />
      </section>

    </main>

  </div>
)
}

export default ResponseMapPage