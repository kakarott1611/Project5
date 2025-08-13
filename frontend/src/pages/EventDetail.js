import { redirect , useRouteLoaderData} from "react-router-dom"//gives us access to currently active route parameters
import EventItem from "../components/EventItem"

function EventDetailPage(){
    //const params= useParams()
    const data= useRouteLoaderData('event-detail')
    return(
        <EventItem event={data.event}/>
    )
}
export default EventDetailPage

export async function loader({request, params}){
    const id= params.eventId
    const response=await fetch ('http://localhost:8080/events/'+id)
    if(!response.ok){
        throw new Response(
  JSON.stringify({ message: "could not fetch events" }),
  {
    status: 500,
    headers: { "Content-Type": "application/json" },
  }
);

    }else{
        return response
    }
}

export async function action({params, request}) {
    const eventId= params.eventId
    const response=await fetch('http://localhost:8080/events/'+eventId, {
        method: request.method
    })
    if(!response.ok){
        throw new Response(
  JSON.stringify({ message: "could not delete" }),
  {
    status: 500,
    headers: { "Content-Type": "application/json" },
  }
    )}
    return redirect('/events')
}