import { useEffect } from 'react';
import classes from './NewsletterSignup.module.css';
import { useFetcher } from 'react-router-dom';

//fetcher is used when u want to trigger action , loader etc without actually navigating/transitioning
// not cause any route change
function NewsletterSignup() {
    const fetcher=useFetcher()
    const {data,state} =fetcher

    useEffect(()=>{
        if(state==='idle' && data && data.message){
            window.alert('Signup Done')
        }
    },[data,state])
  return (
    <fetcher.Form method="post" action='/newsletter' className={classes.newsletter}>
      <input
        type="email"
        placeholder="Sign up for newsletter..."
        aria-label="Sign up for newsletter"
      />
      <button>Sign up</button>
    </fetcher.Form>
  );
}

export default NewsletterSignup;