import { useLoaderData } from 'react-router-dom';
// gets u the access of closest loader data
import EventsList from '../components/EventsList';

function EventsPage() {
  const data= useLoaderData();

  if(data.isError){
    return<p>{data.message}</p>
  }
  const events=data.events
  return (
        
       <EventsList events={events} />
    
  );
}

export default EventsPage;

export async function loader(){
    const response = await fetch('http://localhost:8080/events');

      if (!response.ok) {
        return {isError:true , message: 'could not fetch events'}
      } else {
        return response
      } 
}
// this above piece of code executes on browser not on server i.e client side
//you can return anything in loader
//loader is not react component