import React from 'react'
import { Route, Switch } from 'react-router-dom'

const RegisEx = React.lazy(() => import('./register-extend2'))
const Show = React.lazy(() => import('./show-candidate'))
const ListRegister = React.lazy(() => import('./list-register'))
const SubCandidate = React.lazy(() => import('./sub-candidate'))
const Manage = React.lazy(() => import('./manage'))
const Insert = React.lazy(() => import('./insert'))
const Update = React.lazy(() => import('./update'))
const View = React.lazy(() => import('./view'))
const RegisEx24 = React.lazy(() => import('./register-extend24'))
const Register = ({ SESSION }) => {
  return (
    <Switch>
      <Route path={`/register/register-extend`} render={props => <RegisEx {...props} {...SESSION} />} />
      <Route path={`/register/show-candidate`} render={props => <Show {...props} {...SESSION} />} />
      <Route path={`/register/update/:code`} render={props => <Update {...props} {...SESSION} />} />
      <Route path={`/register/manage`} render={props => <Manage {...props} {...SESSION} />} />
      <Route path={`/register/insert`} render={props => <Insert {...props} {...SESSION} />} />
      <Route path={`/register/sub-candidate`} render={props => <SubCandidate {...props} {...SESSION} />} />
      <Route path={`/register/list-register`} render={props => <ListRegister {...props} {...SESSION} />} />
      <Route path={`/register/register-extend24`} render={props => <RegisEx24 {...props} {...SESSION} />} />
      <Route path={`/`} render={props => <View {...props} {...SESSION} />} />
    </Switch>
  )
}

export default Register