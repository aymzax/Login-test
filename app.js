const supabaseUrl = "YOUR_SUPABASE_URL";
const supabaseKey = "YOUR_SUPABASE_ANON_KEY";

const supabase = window.supabase.createClient(
supabaseUrl,
supabaseKey
);

async function login(){

const email=document.getElementById("email").value;
const password=document.getElementById("password").value;

const {error}=await supabase.auth.signInWithPassword({
email,
password
});

if(error){
document.getElementById("msg").innerText=error.message;
}else{
window.location.href="home.html";
}

}
