// let data =fetch('https://api.github.com/users',{ method:'POST'})
// console.log(data); //Promise { <pending> }

//our syntax
// let data = fetch('https://api.github.com/users')
// console.log(data); //Promise { <pending> }
// console.log(typeof data); //object


//handling the promise bject form fetch
// let data = fetch('https://api.github.com/users')
// console.log(data); //Promise { <pending> }
// data.then ( (result)=>{
//     console.log((result));
    
// })
//output-unreadable fromat
// Response {
//   status: 200,
//   statusText: 'OK',
//   headers: Headers {
//     date: 'Wed, 02 Dec 2026 02:56:09 GMT',
//     'content-type': 'application/json; charset=utf-8',
//     'cache-control': 'public, max-age=60, s-maxage=60',
//     vary: 'Accept,Accept-Encoding, Accept, X-Requested-With',
//     etag: 'W/"3734fc8a97c432b3f7545a9b26fcc90c2db8d05777bc628deba96b1233608a43"',
//     'x-github-media-type': 'github.v3; format=json',
//     ... .. .. 


//to get in readable format we must acess it using json()
// let data = fetch('https://api.github.com/users')
// console.log(data); //Promise { <pending> }
// data.then((result)=>{
//     console.log(result.json()); //Promise { <pending> } //! no change
// })

//what if we call then twice
// let data = fetch('https://api.github.com/users')
// console.log(data); //Promise { <pending> }
// data.then((result)=>{
//     return result;
// })
// .then((result)=>{
//     console.log(result);
// })
//output- //! no change
// Response {
//   status: 200,
//   statusText: 'OK',
//   headers: Headers {
//     date: 'Wed, 02 Dec 2026 03:00:57 GMT',



//call then twice once on object once on json
// let data = fetch('https://api.github.com/users')
// console.log(data); //Promise { <pending> }
// data.then((result)=>{
//     return result;
// })
// .then((result)=>{
//     console.log(result.json()); //Promise { <pending> } //! still no change
// })

// ----------------------------------------
 
//!FINAL correct output

//old0-
//to get in readable format we must acess it using json()
// let data = fetch('https://api.github.com/users')
// console.log(data); //Promise { <pending> }
// data.then((result)=>{
//     console.log(result.json()); //Promise { <pending> } //! no change
// })

//~ final
// let data = fetch('https://api.github.com/users')
// console.log(data); //Promise { <pending> }
// data.then((result)=>{
//     return result.json();
// })
// .then((final)=>{
//     console.log(final); 
// })
//*output-
// Promise { <pending> }
/*
[
  {
    login: 'mojombo',
    id: 1,
    node_id: 'MDQ6VXNlcjE=',
    avatar_url: 'https://avatars.githubusercontent.com/u/1?v=4',
    gravatar_id: '',
    url: 'https://api.github.com/users/mojombo',
    html_url: 'https://github.com/mojombo',
    followers_url: 'https://api.github.com/users/mojombo/followers',
    following_url: 'https://api.github.com/users/mojombo/following{/other_user}',
    gists_url: 'https://api.github.com/users/mojombo/gists{/gist_id}',
    starred_url: 'https://api.github.com/users/mojombo/starred{/owner}{/repo}',
    subscriptions_url: 'https://api.github.com/users/mojombo/subscriptions',
    organizations_url: 'https://api.github.com/users/mojombo/orgs',
    repos_url: 'https://api.github.com/users/mojombo/repos',
    events_url: 'https://api.github.com/users/mojombo/events{/privacy}',
    received_events_url: 'https://api.github.com/users/mojombo/received_events',
    type: 'User',
    user_view_type: 'public',
    site_admin: false
  },
  {
    login: 'defunkt',
    .. 
    .. 
*/


// ----------------------------------------

//async and await
let data = fetch('https://api.github.com/users')
console.log(data); //Promise { <pending> }

async function handleapi(){
    try{
        let result = await data
        // console.log(result); //Promise { <pending> }
        let final = await result;
        // console.log(final); //Response...
        let final2= await result.json()
        console.log(final2);
        //[
//   {
//     login: 'mojombo',
//     id: 1,
//     node_id: 'MDQ6VXNlcjE=',
//     avatar_url: 'https://avatars.githubusercontent.com/u/1?v=4',
//     gravatar_id: '',
        
        
    }
    catch(err){
        console.log(err);
        
    }
}
handleapi()