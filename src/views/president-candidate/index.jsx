import React from 'react'
import { Route, Switch } from 'react-router-dom'

const View = React.lazy(() => import('./view'))
const Score = React.lazy(() => import('./score'))
const Detail = React.lazy(() => import('./detail'))
const Permission = ({ SESSION }) => {
  return (
    <Switch>
      <Route path={`/president-candidate/score`} render={props => <Score {...props} {...SESSION} />} />
      <Route path={'/president-candidate/detail'} render={props => <Detail {...props} {...SESSION} />} />
      <Route path={`/`} render={props => <View {...props} {...SESSION} />} />
    </Switch>
  )
}

export default Permission