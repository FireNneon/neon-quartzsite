import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import * as ExternalPlugin from "./.quartz/plugins"

// Hide these folders from the Explorer sidebar (pages still get built)
ExternalPlugin.Explorer({
  filterFn: (node) => {
    const omit = new Set(["tags", "excalidraw"])
    return !omit.has(node.slugSegment?.toLowerCase() ?? "")
  },
})

const config = await loadQuartzConfig()
export default config
export const layout = await loadQuartzLayout()
