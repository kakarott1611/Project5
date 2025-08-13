import { Outlet } from "react-router-dom"////becoz i want to use it as wrapper
import EventsNavigation from "../components/EventsNavigation"

function EventsRootLayout(){
    return(
        <>
        <EventsNavigation/>
        <Outlet/>
        
        </>
    )
}
export default EventsRootLayout