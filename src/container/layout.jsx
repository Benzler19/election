import React, { useState, createContext } from "react"
import { Header, Content, Sidebar ,Footer} from "./index"
function Layout(props) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleSidebarToggle = () => {
    setMobileOpen(!mobileOpen)
  }

  return (
    <div >
      <div className=" h-screen w-screen ">
        <Sidebar />

        <div className="flex-1">
          <Header handleSidebarToggle={handleSidebarToggle} />
          <Content />
          {/* <Footer/> */}
        </div>
      </div>
    </div>
  )
}
export default Layout
