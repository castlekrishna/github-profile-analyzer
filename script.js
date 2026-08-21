

// get DOM elements
let result = document.getElementById("result")
let profileDiv = document.getElementById("profileDiv")
let repoDiv = document.getElementById("repoDiv")

let submit = document.getElementById("search")
let userSearch = document.getElementById("username")
let clear = document.getElementById("clear")

// global variable 
let repos = []

let sortBtn = document.createElement("button")
sortBtn.innerText= "Sort by Stars"


// sort
sortBtn.onclick = () => {
    repoDiv.innerHTML = ""
    repos.sort((a,b)=>{
        return b.stargazers_count - a.stargazers_count
    })
    toRepoDiv(sortBtn)
    showRepo(repos)
}

// add elements to body

const addToBody = (element) => {
    
    result.appendChild(element) 
}

const toProfileDiv = (element) => {
    
    profileDiv.appendChild(element) 
}

const toRepoDiv = (element) => {
    
    repoDiv.appendChild(element) 
}

// used to add a horizontal line in the web page
const addhr = (div) => {
    let hr = document.createElement("hr")
    div.appendChild(hr)
}
// used to open repo with repo link in a new tab
const openRepo = (element) => {
    window.open(element.html_url, "_blank")
}


// List all the repo's detail on the web page
const showRepo = (data) =>{

    data.forEach(element => {

        let repoCard = document.createElement("div")
        repoCard.classList.add("repo-card")
        
        let repoName = document.createElement("p")
        repoName.innerText = `Repo name: ${element.name}`

        let description = document.createElement("p")
        description.innerText = `Description: ${element.description}`

        let repoURL = document.createElement("p")
        repoURL.innerText = `Repo URL: ${element.html_url}`

        let stars = document.createElement("p")
        stars.innerText = `Stars: ${element.stargazers_count}`

        let language = document.createElement("p")
        language.innerText = `Language: ${element.language}`

        let forks_count = document.createElement("p")
        forks_count.innerText = `Forks Count: ${element.forks_count}`

        let watchers_count = document.createElement("p")
        watchers_count.innerText = `Watchers Count: ${element.watchers_count}`

        let created_at = document.createElement("p")
        created_at.innerText = `Created at: ${element.created_at}`

        let updated_at = document.createElement("p")
        updated_at.innerText = `Updated at: ${element.updated_at}`

        let pushed_at = document.createElement("p")
        pushed_at.innerText = `Pushed at: ${element.pushed_at}`

        let ssh_url = document.createElement("p")
        ssh_url.innerText = `ssh url: ${element.ssh_url}`

        let clone_url = document.createElement("p")
        clone_url.innerText = `clone url: ${element.clone_url}`

        let allow_forking = document.createElement("p")
        allow_forking.innerText = `Allow Forking: ${element.allow_forking}`


        let openRepoBtn = document.createElement("button")
        openRepoBtn.innerText = "Open Repo"

        



        addhr(repoDiv)
        repoCard.appendChild(repoName)
        repoCard.appendChild(description)
        repoCard.appendChild(repoURL)
        repoCard.appendChild(stars)
        repoCard.appendChild(language)
        repoCard.appendChild(forks_count)
        repoCard.appendChild(watchers_count)
        repoCard.appendChild(created_at)
        repoCard.appendChild(updated_at)
        repoCard.appendChild(pushed_at)
        repoCard.appendChild(ssh_url)
        repoCard.appendChild(clone_url)
        repoCard.appendChild(allow_forking)
        repoCard.appendChild(openRepoBtn)

        openRepoBtn.onclick = () => {
            openRepo(element)
        }
        repoDiv.appendChild(repoCard)
    });
    

}


// fetch upto 100 repos of the given username 
const searchRepo = async (username) => {

    let loading = document.createElement("p")
    loading.innerText = "Fetching data please wait..."
    result.appendChild(loading)

    let response = await fetch(`https://api.github.com/users/${username}/repos?per_page=100`)
    repos = await response.json()

    loading.remove()
    
    toRepoDiv(sortBtn)
    

    showRepo(repos)

}


// actual name should be showProfileData as it shows basic details of profile
const showData = (data,username) => {
    

    let name = document.createElement("p")
    name.innerText = `Name: ${data.name}`
    

    let userName = document.createElement("p")
    userName.innerText = `Username: ${data.login}`

    let id = document.createElement("p")
    id.innerText = `ID: ${data.id}`

    let location = document.createElement("p")
    location.innerText = `Location: ${data.location}`

    let email = document.createElement("p")
    email.innerText = `Email: ${data.email}`
    
    let followers = document.createElement("p")
    followers.innerText = `Followers: ${data.followers}`

    let following = document.createElement("p")
    following.innerText = `Following: ${data.following}`

    let createdAT = document.createElement("p")
    createdAT.innerText = `created at: ${data.created_at}`

    let updatedAT = document.createElement("p")
    updatedAT.innerText = `Updated at: ${data.updated_at}`

    let bio = document.createElement("p")
    bio.innerText = `Bio: ${data.bio}`

    let searchRepoBtn = document.createElement("button")
    searchRepoBtn.innerText = `See all repo`
    searchRepoBtn.style.backgroundColor = "green"
    searchRepoBtn.style.color = "black"

    


    // appending elements in body
    addhr(profileDiv)
    toProfileDiv(name)
    toProfileDiv(id)
    toProfileDiv(userName)
    toProfileDiv(followers)
    toProfileDiv(following)
    toProfileDiv(location)
    toProfileDiv(email)
    toProfileDiv(createdAT)
    toProfileDiv(updatedAT)
    toProfileDiv(bio)
    toProfileDiv(searchRepoBtn)
    
    searchRepoBtn.onclick = () => {
        searchRepo(username)

    }
}



// main

clear.onclick = () =>{
    result.innerHTML = ""
}

submit.onclick = async(event) =>{
    event.preventDefault()
    
    let username = userSearch.value.trim()

    if (username === ""){
        return
    }
    profileDiv.innerHTML = ""
    repoDiv.innerHTML = ""

    try{

        let loading = document.createElement("p")
        loading.innerText = "Fetching data please wait..."
        result.appendChild(loading)


        let response = await fetch(`https://api.github.com/users/${username}`)
        let data = await response.json()
        
        
        loading.remove()

        
        showData(data,username)
        }
        
    catch(error){
        console.log(error.message);
    }
}