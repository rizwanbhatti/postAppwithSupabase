const createClient = supabase.createClient(
  "https://zpbsivahicrkejrlwwkf.supabase.co",
  "sb_publishable_sIIZcj7bOwPLp00axq5Nbw_nW1WxxIA",
);

// console.log(createClient);

async function getSession() {
  const { data, error } = await createClient.auth.getSession();

  if (error) {
    console.log(error);
  }
  console.log(data.session);


if(!data.session){

alert('plz login your Account ')

window.location.href = 'login.html'
}

if(data.session){
    window.location.href = 'addPost.html'
}

}



async function login(){

let email =   document.getElementById('email').value  
let password =document.getElementById('password').value
const { data, error } = await createClient.auth.signInWithPassword({
  email: email,
  password: password,
})
if (error) {
 console.log(error);
 
if(error.message == 'Invalid login credentials' ){

    alert('Email ya password ghalat hai')
    return
}

}
alert('Login Succe')
window.location.href= 'addPost.html'


}



async function logout(){

    const { error } = await createClient.auth.signOut()

    window.location.href = 'index.html'
}



if(window.location.pathname.includes('addPost.html')){
getUser()

}
    
    async function getUser() {
        const { data: { user } } = await createClient.auth.getUser()
        
    console.log(user.user_metadata.first_name);
    

let userName = document.getElementById('userName').innerText= user.user_metadata.first_name

}









async function  addPost() {
  
  const inputUser = document.getElementById("inputUser").value;
  const userTextArea = document.getElementById("userTextArea").value;
  


  const { data, error } = await createClient
  .from('userPost')
  .insert({ inputUser, userTextArea })
  .select()

if(error){
console.log(error);
return
}

console.log(data);

  postLoad()
}


async function postLoad(){

const show = document.querySelectorAll('.container')

console.log(show[1].innerHTML);


const { data, error } = await createClient.from('userPost').select()
if (error) {
  // Logs the full error: message, code, details, and hint.
  console.error(error)
  return
}
console.log(data);
data.forEach(post => {
  show[1].innerHTML +=`<div class="post">
        <div class="post-header">
            <div class="avatar">A</div>
            
            <div class="user-info">
                <h4>Ali Khan</h4>
                <span>${new Date(post.created_at).toDateString()}</span>
            </div>
        </div>
        
        <div class="post-title">
            ${post.inputUser}
        </div>
        
        <div class="post-content">
          ${post.userTextArea}
        </div>
        
        <div class="actions">
            <div class="action">👍 Like</div>
            <div class="action">💬 Comment</div>
        </div>
    </div>`
  
});


}

postLoad()