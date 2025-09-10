import React from 'react'
import { Route, Switch } from 'react-router-dom'

const View = React.lazy(() => import('./view'))
const ListCouncil = React.lazy(() => import('./list-council'))
const Manage = React.lazy(() => import('./manage'))
const SubCandidate = React.lazy(() => import('./sub-candidate'))
const Insert = React.lazy(() => import('./insert'))
const Update = React.lazy(() => import('./update'))
const SecView = React.lazy(() => import('./view-copy'))
const Announce = React.lazy(() => import('./announce-sub'))
const Permission = ({ SESSION }) => {
  return (
    <Switch>
      <Route path={`/council-candidate/announce-sub`} render={props => <Announce {...props} {...SESSION} />} />
      <Route path={`/council-candidate/sec-view`} render={props => <SecView {...props} {...SESSION} />} />
      <Route path={`/council-candidate/update/:code`} render={props => <Update {...props} {...SESSION} />} />
      <Route path={`/council-candidate/insert`} render={props => <Insert {...props} {...SESSION} />} />
      <Route path={`/council-candidate/list-council`} render={props => <ListCouncil  {...props} {...SESSION} />} />
      <Route path={`/council-candidate/manage`} render={props => <Manage  {...props} {...SESSION} />} />
      <Route path={`/council-candidate/sub-candidate`} render={props => <SubCandidate  {...props} {...SESSION} />} />
      
      <Route path={`/`} render={props => <View {...props} {...SESSION} />} />
    </Switch>
  )
}

export default Permission