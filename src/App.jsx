import React, { useState } from "react"
import "./index.css"
import "./style"
import { BrowserRouter, Route, Switch, HashRouter } from "react-router-dom"
const Layout = React.lazy(() => import("./container/layout"))

function App() {
  const [count, setCount] = useState(0)

  return (
      <HashRouter>
        <React.Suspense>
          <Switch>
            <Route path="/" name="หน้าแรก" render={(props) => <Layout {...props} />} />
          </Switch>
        </React.Suspense>
      </HashRouter>
  )
}

export default App