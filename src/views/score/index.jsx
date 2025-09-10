import React from "react"
import { Route, Switch } from "react-router-dom"

const View = React.lazy(() => import("./view"))
const View2 = React.lazy(() => import("./view2"))
const ViewEx = React.lazy(() => import("./score-extend"))
const ScoreRegister = React.lazy(() => import("./score-register"))
const ScoreSubcandidate = React.lazy(() => import("./score-sub-candidate"))
const Permission = ({ SESSION }) => {
  return (
    <Switch>
      <Route path={`/score/score-sub-candidate`} render={(props) => <ScoreSubcandidate {...props} {...SESSION} />} />
      <Route path={`/score/score-register`} render={(props) => <ScoreRegister {...props} {...SESSION} />} />
      <Route path={`/score/score-extend`} render={(props) => <ViewEx {...props} {...SESSION} />} />
      <Route path={`/score/view2`} render={(props) => <View2 {...props} {...SESSION} />} />
      <Route path={`/`} render={(props) => <View {...props} {...SESSION} />} />
    </Switch>
  )
}

export default Permission
